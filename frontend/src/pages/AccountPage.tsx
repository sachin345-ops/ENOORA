import { Layout } from '@/components/layout/Layout';
import { useAuthStore } from '@/store/authStore';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
    User,
    Package,
    LogOut,
    LayoutDashboard,
    Settings,
    CreditCard,
    Award,
    ChevronRight,
    Loader2
} from 'lucide-react';
import api from '@/services/api';
import toast from 'react-hot-toast';

interface UserProfile {
    id: number;
    email: string;
    fullName: string;
    role: string;
    phone: string;
    points: number;
    membershipStatus: string;
    isMember: boolean;
}

interface OrderItem {
    productId: number;
    productName: string;
    quantity: number;
    price: number;
}

interface Order {
    id: number;
    totalAmount: number;
    status: string;
    paymentMethod: string;
    items: OrderItem[];
    createdAt?: string;
    trackingNumber?: string;
    courierPartner?: string;
    estimatedDeliveryDate?: string;
}

export default function AccountPage() {
    const { user, logout, updateUser } = useAuthStore();
    const navigate = useNavigate();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchProfile = async () => {
            try {
                const response = await api.get('/users/me');
                setProfile(response.data);
                updateUser(response.data);
            } catch (error) {
                console.error('Failed to fetch profile', error);
                toast.error('Session expired. Please log in again.');
                logout();
                navigate('/login');
            } finally {
                setIsLoading(false);
            }
        };

        const fetchOrders = async () => {
            try {
                const response = await api.get('/orders/my-orders');
                setOrders(response.data);
            } catch (error) {
                console.error('Failed to fetch orders', error);
            }
        };

        fetchProfile();
        fetchOrders();
    }, [user, navigate, logout, updateUser]);

    if (isLoading) {
        return (
            <Layout>
                <div className="min-h-[60vh] flex items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-forest" />
                </div>
            </Layout>
        );
    }

    const handleLogout = () => {
        logout();
        toast.success('Logged out successfully');
        navigate('/');
    };

    return (
        <Layout>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl border border-stone/30 shadow-sm overflow-hidden sticky top-36">
                            <div className="p-6 border-b border-stone/10 bg-parchment/30">
                                <div className="w-16 h-16 bg-forest rounded-full flex items-center justify-center text-white mb-4 shadow-lg shadow-forest/20">
                                    <User className="w-8 h-8" />
                                </div>
                                <h2 className="font-serif text-xl text-charcoal leading-tight">{profile?.fullName}</h2>
                                <p className="text-xs text-warm-gray mt-1 truncate">{profile?.email}</p>
                                <span className="inline-block mt-3 px-2 py-0.5 bg-forest/10 text-forest text-[10px] font-bold uppercase tracking-wider rounded">
                                    {profile?.membershipStatus} MEMBER
                                </span>
                            </div>

                            <nav className="p-2">
                                <button
                                    onClick={() => setActiveTab('overview')}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-forest text-white' : 'text-charcoal/70 hover:bg-parchment'}`}
                                >
                                    <LayoutDashboard className="w-4 h-4" /> Overview
                                </button>
                                <button
                                    onClick={() => setActiveTab('orders')}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'orders' ? 'bg-forest text-white' : 'text-charcoal/70 hover:bg-parchment'}`}
                                >
                                    <Package className="w-4 h-4" /> My Orders
                                </button>
                                <button
                                    onClick={() => setActiveTab('rewards')}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'rewards' ? 'bg-forest text-white' : 'text-charcoal/70 hover:bg-parchment'}`}
                                >
                                    <Award className="w-4 h-4" /> Heritage Rewards
                                </button>
                                <button
                                    onClick={() => setActiveTab('settings')}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'settings' ? 'bg-forest text-white' : 'text-charcoal/70 hover:bg-parchment'}`}
                                >
                                    <Settings className="w-4 h-4" /> Settings
                                </button>
                                <hr className="my-2 border-stone/10" />
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                                >
                                    <LogOut className="w-4 h-4" /> Sign Out
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {activeTab === 'overview' && (
                            <div className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="bg-forest rounded-2xl p-6 text-white shadow-lg shadow-forest/20 relative overflow-hidden group">
                                        <Award className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 group-hover:scale-110 transition-transform duration-500" />
                                        <p className="text-xs font-bold uppercase tracking-widest text-white/70 mb-1">Heritage Points</p>
                                        <h3 className="text-4xl font-serif font-bold">{profile?.points}</h3>
                                        <p className="text-[10px] mt-4 flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer">
                                            How to earn more <ChevronRight className="w-3 h-3" />
                                        </p>
                                    </div>
                                    <div className="bg-white rounded-2xl p-6 border border-stone/30 shadow-sm md:col-span-2">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-parchment rounded-xl flex items-center justify-center">
                                                <CreditCard className="w-6 h-6 text-forest" />
                                            </div>
                                            <div>
                                                <h4 className="font-serif text-lg text-charcoal">Quick Checkout</h4>
                                                <p className="text-xs text-warm-gray">Manage your saved addresses and payments</p>
                                            </div>
                                            <button className="ml-auto btn-secondary py-2 px-4 text-xs">Manage</button>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl border border-stone/30 shadow-sm overflow-hidden">
                                    <div className="p-6 border-b border-stone/10 flex items-center justify-between">
                                        <h3 className="font-serif text-xl text-charcoal">Recent Orders</h3>
                                        <button onClick={() => setActiveTab('orders')} className="text-forest text-sm font-semibold hover:underline">View All</button>
                                    </div>
                                    {orders.length > 0 ? (
                                        <div className="divide-y divide-stone/10">
                                            {orders.slice(0, 3).map((order) => (
                                                <div key={order.id} className="p-6 flex items-center justify-between hover:bg-parchment/30 transition-colors">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-10 h-10 bg-parchment rounded-lg flex items-center justify-center">
                                                            <Package className="w-5 h-5 text-forest" />
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-medium text-charcoal">Order #{order.id}</p>
                                                            <p className="text-xs text-warm-gray">{order.items.length} items • ₹{order.totalAmount}</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                                            {order.status}
                                                        </span>
                                                        <ChevronRight className="w-4 h-4 text-stone" />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="p-12 text-center">
                                            <Package className="w-12 h-12 text-stone mx-auto mb-4" />
                                            <h4 className="font-medium text-charcoal mb-1">No orders yet</h4>
                                            <p className="text-sm text-warm-gray mb-6">Start your heritage journey today.</p>
                                            <button onClick={() => navigate('/shop')} className="btn-primary py-2 px-6 text-sm">Shop Now</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'orders' && (
                            <div className="bg-white rounded-2xl border border-stone/30 shadow-sm min-h-[400px]">
                                <div className="p-6 border-b border-stone/10">
                                    <h3 className="font-serif text-xl text-charcoal">My Orders</h3>
                                </div>
                                {orders.length > 0 ? (
                                    <div className="divide-y divide-stone/10">
                                        {orders.map((order) => (
                                            <div key={order.id} className="p-8">
                                                <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                                                    <div>
                                                        <span className="text-xs font-bold text-warm-gray uppercase tracking-widest block mb-1">Order Number</span>
                                                        <h4 className="text-lg font-serif text-charcoal">#ENR-{order.id}</h4>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="text-xs font-bold text-warm-gray uppercase tracking-widest block mb-1">Total Amount</span>
                                                        <p className="text-lg font-bold text-forest">₹{order.totalAmount}</p>
                                                    </div>
                                                    <div className="w-full sm:w-auto">
                                                        <span className={`inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-forest/10 text-forest'}`}>
                                                            {order.status}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="space-y-4 bg-parchment/20 rounded-xl p-4 border border-stone/10">
                                                    {order.items.map((item, idx) => (
                                                        <div key={idx} className="flex justify-between items-center text-sm">
                                                            <div className="flex items-center gap-3">
                                                                <div className="w-8 h-8 bg-white rounded flex items-center justify-center text-[10px] font-bold text-forest border border-stone/20">
                                                                    {item.quantity}x
                                                                </div>
                                                                <span className="text-charcoal font-medium">{item.productName}</span>
                                                            </div>
                                                            <span className="text-warm-gray">₹{item.price * item.quantity}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="mt-6 flex justify-end gap-4">
                                                    <button 
                                                        onClick={() => navigate(`/track?id=${order.id}&email=${profile?.email}`)}
                                                        className="text-xs font-bold uppercase tracking-wider text-forest hover:underline"
                                                    >
                                                        Track Harvest
                                                    </button>
                                                    <button className="text-xs font-bold uppercase tracking-wider text-charcoal hover:underline">Download Invoice</button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-12 text-center text-balance">
                                        <Package className="w-12 h-12 text-stone mx-auto mb-4" />
                                        <h4 className="font-medium text-charcoal mb-2 text-lg">Your harvest history is empty</h4>
                                        <p className="text-sm text-warm-gray mb-8 max-w-sm mx-auto">Once you've placed an order, you'll be able to track its journey from Siddharthnagar to your kitchen here.</p>
                                        <button onClick={() => navigate('/shop')} className="btn-primary py-3 px-8 text-sm">Explore Collection</button>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'rewards' && (
                            <div className="space-y-6">
                                <div className="bg-bone rounded-2xl p-8 border border-forest/20 flex flex-col md:flex-row items-center gap-8 shadow-sm">
                                    <div className="w-24 h-24 bg-forest rounded-full flex items-center justify-center text-white shrink-0 shadow-xl shadow-forest/20">
                                        <Award className="w-12 h-12" />
                                    </div>
                                    <div className="text-center md:text-left">
                                        <h3 className="font-serif text-2xl text-charcoal mb-2">Heritage Club Rewards</h3>
                                        <p className="text-sm text-warm-gray max-w-md">Your points are a reflection of your commitment to sustainable heritage farming. Redeem them for exclusive discounts and limited harvests.</p>
                                    </div>
                                    <div className="md:ml-auto text-center shrink-0">
                                        <p className="text-xs uppercase tracking-widest text-warm-gray mb-1">Total Points</p>
                                        <p className="text-5xl font-serif font-bold text-forest">{profile?.points}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-white p-6 rounded-2xl border border-stone/30 opacity-50 relative overflow-hidden grayscale">
                                        <div className="absolute inset-0 bg-parchment/20 z-0"></div>
                                        <div className="relative z-10">
                                            <span className="inline-block px-2 py-0.5 bg-stone/20 text-stone text-[10px] font-bold rounded mb-3">500 POINTS</span>
                                            <h4 className="font-medium text-charcoal mb-1">₹50 Discount Voucher</h4>
                                            <p className="text-xs text-warm-gray">Redeemable on any order above ₹499</p>
                                        </div>
                                    </div>
                                    <div className="bg-white p-6 rounded-2xl border border-stone/30 opacity-50 relative overflow-hidden grayscale">
                                        <div className="absolute inset-0 bg-parchment/20 z-0"></div>
                                        <div className="relative z-10">
                                            <span className="inline-block px-2 py-0.5 bg-stone/20 text-stone text-[10px] font-bold rounded mb-3">1000 POINTS</span>
                                            <h4 className="font-medium text-charcoal mb-1">Free Heritage Jute Bag</h4>
                                            <p className="text-xs text-warm-gray">Limited edition hand-woven jute bag</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div className="bg-white rounded-2xl border border-stone/30 shadow-sm overflow-hidden">
                                <div className="p-6 border-b border-stone/10">
                                    <h3 className="font-serif text-xl text-charcoal">Account Settings</h3>
                                </div>
                                <div className="p-8 space-y-8">
                                    <div>
                                        <h4 className="text-sm font-bold uppercase tracking-wider text-charcoal/70 mb-4">Personal Information</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="text-xs text-warm-gray">Full Name</label>
                                                <p className="text-sm font-medium text-charcoal border-b border-stone/20 py-1">{profile?.fullName}</p>
                                            </div>
                                            <div>
                                                <label className="text-xs text-warm-gray">Email Address</label>
                                                <p className="text-sm font-medium text-charcoal border-b border-stone/20 py-1">{profile?.email}</p>
                                            </div>
                                            <div>
                                                <label className="text-xs text-warm-gray">Phone Number</label>
                                                <p className="text-sm font-medium text-charcoal border-b border-stone/20 py-1">{profile?.phone}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <hr className="border-stone/10" />
                                    <div>
                                        <h4 className="text-sm font-bold uppercase tracking-wider text-charcoal/70 mb-4">Security</h4>
                                        <button className="btn-secondary py-2 px-6 text-xs">Change Password</button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
