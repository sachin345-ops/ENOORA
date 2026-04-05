import { Layout } from '@/components/layout/Layout';
import { useEffect, useState } from 'react';
import api from '@/services/api';
import {
    Package,
    ShoppingCart,
    TrendingUp,
    RefreshCcw,
    AlertCircle,
    ChevronRight,
    Loader2,
    Users
} from 'lucide-react';
import toast from 'react-hot-toast';

interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    sku: string;
    isActive: boolean;
}

interface Order {
    id: number;
    totalAmount: number;
    status: string;
    guestEmail: string;
    createdAt: string;
}

interface UserDTO {
    id: number;
    email: string;
    fullName: string;
    role: string;
    phone: string;
    points: number;
    membershipStatus: string;
    isMember: boolean;
}

interface AnalyticsDTO {
    totalUsers: number;
    totalOrders: number;
    totalRevenue: number;
    totalProductsSold: number;
}

export default function AdminDashboard() {
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [users, setUsers] = useState<UserDTO[]>([]);
    const [analytics, setAnalytics] = useState<AnalyticsDTO>({
        totalUsers: 0,
        totalOrders: 0,
        totalRevenue: 0,
        totalProductsSold: 0
    });
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'customers'>('inventory');

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const [prodRes, orderRes, usersRes, analyticsRes] = await Promise.all([
                api.get('/admin/products'),
                api.get('/admin/orders'),
                api.get('/admin/users'),
                api.get('/admin/analytics')
            ]);
            setProducts(prodRes.data);
            setOrders(orderRes.data);
            setUsers(usersRes.data);
            setAnalytics(analyticsRes.data);
        } catch (error) {
            console.error('Failed to fetch admin data', error);
            toast.error('Failed to load dashboard data');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const updateStock = async (id: number, newStock: number) => {
        try {
            await api.patch(`/admin/products/${id}/stock?stock=${newStock}`);
            setProducts(products.map(p => p.id === id ? { ...p, stock: newStock } : p));
            toast.success('Stock updated');
        } catch (error) {
            toast.error('Failed to update stock');
        }
    };

    const updateOrderStatus = async (id: number, status: string) => {
        try {
            await api.patch(`/admin/orders/${id}/status?status=${status}`);
            setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
            toast.success('Order status updated');
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    if (isLoading && products.length === 0) {
        return (
            <Layout>
                <div className="min-h-[60vh] flex items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-forest" />
                </div>
            </Layout>
        );
    }

    const lowStockCount = products.filter(p => p.stock < 10).length;

    return (
        <Layout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="mb-10 block flex justify-between items-center">
                    <div>
                        <h1 className="font-serif text-4xl text-charcoal mb-2">Admin Command Center</h1>
                        <p className="text-warm-gray">Manage your heritage harvest and member orders.</p>
                    </div>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    <div className="bg-white p-6 rounded-2xl border border-stone/30 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center text-forest">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-warm-gray uppercase tracking-widest">Total Revenue</p>
                            <h3 className="text-2xl font-serif font-bold text-charcoal">₹{analytics.totalRevenue?.toLocaleString() || 0}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-stone/30 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center text-forest">
                            <ShoppingCart className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-warm-gray uppercase tracking-widest">Items Sold</p>
                            <h3 className="text-2xl font-serif font-bold text-charcoal">{analytics.totalProductsSold || 0}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-stone/30 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 bg-forest/10 rounded-xl flex items-center justify-center text-forest">
                            <Users className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-warm-gray uppercase tracking-widest">Total Users</p>
                            <h3 className="text-2xl font-serif font-bold text-charcoal">{analytics.totalUsers || 0}</h3>
                        </div>
                    </div>
                    <div className={`p-6 rounded-2xl border shadow-sm flex items-center gap-4 ${lowStockCount > 0 ? 'bg-red-50 border-red-200' : 'bg-white border-stone/30'}`}>
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${lowStockCount > 0 ? 'bg-red-100 text-red-600' : 'bg-forest/10 text-forest'}`}>
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-warm-gray uppercase tracking-widest">Low Stock</p>
                            <h3 className={`text-2xl font-serif font-bold ${lowStockCount > 0 ? 'text-red-600' : 'text-charcoal'}`}>{lowStockCount} Items</h3>
                        </div>
                    </div>
                </div>

                {/* Main Tabs */}
                <div className="bg-white rounded-3xl border border-stone/30 shadow-sm overflow-hidden">
                    <div className="border-b border-stone/10 bg-parchment/30 px-6 py-2 flex items-center justify-between">
                        <div className="flex">
                            <button
                                onClick={() => setActiveTab('inventory')}
                                className={`px-6 py-4 text-sm font-bold uppercase tracking-widest transition-all border-b-2 ${activeTab === 'inventory' ? 'border-forest text-forest' : 'border-transparent text-warm-gray hover:text-charcoal'}`}
                            >
                                Inventory Manager
                            </button>
                            <button
                                onClick={() => setActiveTab('orders')}
                                className={`px-6 py-4 text-sm font-bold uppercase tracking-widest transition-all border-b-2 ${activeTab === 'orders' ? 'border-forest text-forest' : 'border-transparent text-warm-gray hover:text-charcoal'}`}
                            >
                                Harvest Orders
                            </button>
                            <button
                                onClick={() => setActiveTab('customers')}
                                className={`px-6 py-4 text-sm font-bold uppercase tracking-widest transition-all border-b-2 ${activeTab === 'customers' ? 'border-forest text-forest' : 'border-transparent text-warm-gray hover:text-charcoal'}`}
                            >
                                Heritage Club Members
                            </button>
                        </div>
                        <button
                            onClick={fetchData}
                            className="p-2 text-warm-gray hover:text-forest transition-colors rounded-full hover:bg-forest/5"
                        >
                            <RefreshCcw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                        </button>
                    </div>

                    <div className="p-6">
                        {activeTab === 'inventory' && (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-stone/10 font-bold text-xs text-warm-gray uppercase tracking-widest">
                                            <th className="px-6 py-4">Product</th>
                                            <th className="px-6 py-4">SKU</th>
                                            <th className="px-6 py-4">Price</th>
                                            <th className="px-6 py-4">Stock</th>
                                            <th className="px-6 py-4">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-stone/10">
                                        {products.map((product) => (
                                            <tr key={product.id} className="group hover:bg-parchment/20 transition-colors">
                                                <td className="px-6 py-4">
                                                    <p className="font-serif text-lg text-charcoal leading-tight">{product.name}</p>
                                                </td>
                                                <td className="px-6 py-4 font-mono text-xs text-warm-gray">{product.sku}</td>
                                                <td className="px-6 py-4 font-bold text-charcoal">₹{product.price}</td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <span className={`w-2 h-2 rounded-full ${product.stock < 10 ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></span>
                                                        <input
                                                            type="number"
                                                            defaultValue={product.stock}
                                                            onBlur={(e) => updateStock(product.id, parseInt(e.target.value))}
                                                            className="w-20 bg-stone/5 border-none rounded px-2 py-1 text-sm font-bold focus:ring-1 focus:ring-forest"
                                                        />
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest ${product.isActive ? 'bg-forest/10 text-forest' : 'bg-stone/20 text-stone'}`}>
                                                        {product.isActive ? 'Visible' : 'Hidden'}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === 'orders' && (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-stone/10 font-bold text-xs text-warm-gray uppercase tracking-widest">
                                            <th className="px-6 py-4">Order ID</th>
                                            <th className="px-6 py-4">Customer</th>
                                            <th className="px-6 py-4">Amount</th>
                                            <th className="px-6 py-4">Status</th>
                                            <th className="px-6 py-4">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-stone/10">
                                        {orders.map((order) => (
                                            <tr key={order.id} className="group hover:bg-parchment/20 transition-colors">
                                                <td className="px-6 py-4 font-bold text-forest">#ENR-{order.id}</td>
                                                <td className="px-6 py-4">
                                                    <p className="text-sm font-medium text-charcoal">{order.guestEmail}</p>
                                                </td>
                                                <td className="px-6 py-4 font-bold text-charcoal">₹{order.totalAmount}</td>
                                                <td className="px-6 py-4">
                                                    <select
                                                        value={order.status}
                                                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                        className="bg-stone/5 border-none rounded px-3 py-1.5 text-xs font-bold uppercase tracking-wider focus:ring-1 focus:ring-forest appearance-none pr-8 cursor-pointer"
                                                    >
                                                        <option value="PENDING">Pending</option>
                                                        <option value="PAID">Paid</option>
                                                        <option value="PACKED">Packed</option>
                                                        <option value="SHIPPED">Shipped</option>
                                                        <option value="DELIVERED">Delivered</option>
                                                        <option value="CANCELLED">Cancelled</option>
                                                    </select>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <button className="text-forest hover:text-forest-dark transition-colors">
                                                        <ChevronRight className="w-5 h-5" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === 'customers' && (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-stone/10 font-bold text-xs text-warm-gray uppercase tracking-widest">
                                            <th className="px-6 py-4">Customer</th>
                                            <th className="px-6 py-4">Email</th>
                                            <th className="px-6 py-4">Role</th>
                                            <th className="px-6 py-4">Membership Level</th>
                                            <th className="px-6 py-4">Points</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-stone/10">
                                        {users.map((user) => (
                                            <tr key={user.id} className="group hover:bg-parchment/20 transition-colors">
                                                <td className="px-6 py-4 font-bold text-charcoal">{user.fullName || 'N/A'}</td>
                                                <td className="px-6 py-4">
                                                    <p className="text-sm font-medium text-charcoal">{user.email}</p>
                                                </td>
                                                <td className="px-6 py-4 font-bold text-charcoal">
                                                    <span className={`px-2 py-1 rounded text-xs uppercase ${user.role === 'ADMIN' ? 'bg-forest text-white' : 'bg-stone/10 text-stone'}`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-0.5 rounded text-xs font-bold tracking-widest uppercase ${user.membershipStatus === 'GOLD' ? 'bg-yellow-100 text-yellow-800 border border-yellow-300' :
                                                            user.membershipStatus === 'SILVER' ? 'bg-gray-100 text-gray-800 border border-gray-300' :
                                                                user.membershipStatus === 'BRONZE' ? 'bg-orange-100 text-orange-800 border border-orange-300' :
                                                                    user.membershipStatus === 'HERITAGE' ? 'bg-forest/10 text-forest border border-forest/20' :
                                                                        'bg-stone/5 text-charcoal/50 border border-stone/10'
                                                        }`}>
                                                        {user.membershipStatus}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-forest font-bold">{user.points}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}

