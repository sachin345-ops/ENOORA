import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Package, Search, Truck, CheckCircle, Clock, MapPin, Calendar, HelpCircle } from 'lucide-react';
import api from '@/services/api';
import toast from 'react-hot-toast';

interface OrderItem {
    productName: string;
    quantity: number;
    price: number;
}

interface OrderDetails {
    id: number;
    status: string;
    totalAmount: number;
    items: OrderItem[];
    trackingNumber?: string;
    courierPartner?: string;
    estimatedDeliveryDate?: string;
    createdAt: string;
}

const statusSteps = [
    { key: 'PENDING', label: 'Order Placed', icon: Clock },
    { key: 'PAID', label: 'Payment Confirmed', icon: CheckCircle },
    { key: 'PACKED', label: 'Processed', icon: Package },
    { key: 'SHIPPED', label: 'In Transit', icon: Truck },
    { key: 'DELIVERED', label: 'Delivered', icon: MapPin },
];

export default function TrackingPage() {
    const [searchParams] = useSearchParams();
    const [orderId, setOrderId] = useState(searchParams.get('id') || '');
    const [email, setEmail] = useState(searchParams.get('email') || '');
    const [order, setOrder] = useState<OrderDetails | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (orderId && email) {
            autoTrack();
        }
    }, []);

    const autoTrack = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/orders/track?id=${orderId}&email=${email}`);
            setOrder(response.data);
        } catch (error) {
            console.error('Auto tracking failed', error);
        } finally {
            setLoading(false);
        }
    };

    const handleTrack = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await api.get(`/orders/track?id=${orderId}&email=${email}`);
            setOrder(response.data);
        } catch (error: any) {
            console.error('Tracking failed', error);
            toast.error(error.response?.data?.message || 'Order not found. Please check your details.');
            setOrder(null);
        } finally {
            setLoading(false);
        }
    };

    const getStatusIndex = (status: string) => {
        return statusSteps.findIndex(step => step.key === status);
    };

    const currentStatusIndex = order ? getStatusIndex(order.status) : -1;

    return (
        <Layout>
            <div className="bg-cream min-h-screen py-16">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h1 className="section-heading mb-4 text-4xl">Track Your Harvest</h1>
                        <p className="section-subheading max-w-lg mx-auto">
                            Follow your heritage rice from the fields of Siddharthnagar to your kitchen.
                        </p>
                    </div>

                    {/* Tracking Form */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone/30 mb-10">
                        <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1">
                                <label className="block text-xs font-bold uppercase tracking-widest text-warm-gray mb-2 ml-1">Order ID</label>
                                <div className="relative">
                                    <Package className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone" />
                                    <input
                                        type="text"
                                        placeholder="e.g. 1001"
                                        value={orderId}
                                        onChange={(e) => setOrderId(e.target.value)}
                                        required
                                        className="w-full input-field pl-12"
                                    />
                                </div>
                            </div>
                            <div className="flex-1">
                                <label className="block text-xs font-bold uppercase tracking-widest text-warm-gray mb-2 ml-1">Email Address</label>
                                <div className="relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone" />
                                    <input
                                        type="email"
                                        placeholder="your@email.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="w-full input-field pl-12"
                                    />
                                </div>
                            </div>
                            <div className="md:pt-6">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full md:w-auto bg-forest text-white px-8 py-3.5 rounded-xl font-bold tracking-wide hover:bg-forest-light transition-all flex items-center justify-center gap-2 group disabled:opacity-70"
                                >
                                    {loading ? 'Searching...' : 'Track Now'}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Tracking Results */}
                    {order && (
                        <div className="space-y-6 animate-fade-in">
                            {/* Status Timeline */}
                            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-stone/30">
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
                                    <div>
                                        <span className="text-xs font-bold text-forest uppercase tracking-widest block mb-1">Status</span>
                                        <h2 className="text-2xl font-serif text-charcoal">{order.status.replace('_', ' ')}</h2>
                                    </div>
                                    <div className="text-left md:text-right">
                                        <span className="text-xs font-bold text-warm-gray uppercase tracking-widest block mb-1">Estimated Delivery</span>
                                        <div className="flex items-center gap-2 text-charcoal font-bold">
                                            <Calendar className="w-4 h-4 text-forest" />
                                            {order.estimatedDeliveryDate || 'Processing...'}
                                        </div>
                                    </div>
                                </div>

                                {/* Visual Progress Bar */}
                                <div className="relative mt-16 mb-20 px-4">
                                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-stone/20 -translate-y-1/2 overflow-hidden">
                                        <div 
                                            className="h-full bg-forest transition-all duration-1000 ease-out"
                                            style={{ width: `${(currentStatusIndex / (statusSteps.length - 1)) * 100}%` }}
                                        ></div>
                                    </div>
                                    
                                    <div className="relative flex justify-between">
                                        {statusSteps.map((step, index) => {
                                            const Icon = step.icon;
                                            const isActive = index <= currentStatusIndex;
                                            const isCurrent = index === currentStatusIndex;

                                            return (
                                                <div key={step.key} className="flex flex-col items-center group">
                                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all duration-500 border-4 ${
                                                        isActive 
                                                            ? 'bg-forest border-cream text-white scale-110 shadow-lg shadow-forest/20' 
                                                            : 'bg-white border-stone/20 text-stone'
                                                    } ${isCurrent ? 'ring-4 ring-forest/20' : ''}`}>
                                                        <Icon className="w-5 h-5" />
                                                    </div>
                                                    <div className="absolute top-16 text-center">
                                                        <p className={`text-[10px] md:text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors ${
                                                            isActive ? 'text-forest' : 'text-stone'
                                                        }`}>
                                                            {step.label}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Courier Details */}
                                {order.trackingNumber && (
                                    <div className="bg-parchment/50 rounded-2xl p-6 border border-stone/20 flex flex-col md:flex-row justify-between items-center gap-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-stone/30">
                                                <Truck className="w-6 h-6 text-forest" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-warm-gray uppercase tracking-widest">{order.courierPartner || 'Shipping Partner'}</p>
                                                <p className="text-lg font-mono font-bold text-charcoal">{order.trackingNumber}</p>
                                            </div>
                                        </div>
                                        <button className="btn-secondary !py-2.5 !px-6 !text-xs whitespace-nowrap">
                                            Open Tracking Link
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Order Summary */}
                            <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone/30">
                                <h3 className="font-serif text-xl mb-6">Order Details</h3>
                                <div className="space-y-4">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center py-3 border-b border-stone/10 last:border-0">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-parchment rounded-lg flex items-center justify-center font-bold text-forest border border-stone/20">
                                                    {item.quantity}
                                                </div>
                                                <span className="font-medium text-charcoal">{item.productName}</span>
                                            </div>
                                            <span className="font-bold">₹{item.price * item.quantity}</span>
                                        </div>
                                    ))}
                                    <div className="pt-4 flex justify-between items-center">
                                        <span className="font-serif text-lg">Total Amount</span>
                                        <span className="text-2xl font-bold text-forest">₹{order.totalAmount}</span>
                                    </div>
                                </div>
                            </div>

                            <p className="text-center text-warm-gray text-xs py-4 flex items-center justify-center gap-2">
                                <HelpCircle className="w-4 h-4" /> Need help? Contact us on WhatsApp
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}

const ArrowRight = ({ className }: { className?: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
    </svg>
);
