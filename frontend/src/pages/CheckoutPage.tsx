import { Layout } from '@/components/layout/Layout';
import { useCartStore } from '@/store/cartStore';
import { useForm } from 'react-hook-form';
import api from '@/services/api';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/authStore';

const checkoutSchema = z.object({
    fullName: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email'),
    phone: z.string().min(10, 'Valid phone number required'),
    street: z.string().min(5, 'Street address required'),
    city: z.string().min(2, 'City required'),
    state: z.string().min(2, 'State required'),
    zipCode: z.string().min(6, 'Valid PIN code required'),
    paymentMethod: z.enum(['COD', 'RAZORPAY']),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
    const { items, total, clearCart } = useCartStore();
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);

    const form = useForm<CheckoutFormValues>({
        resolver: zodResolver(checkoutSchema),
        defaultValues: {
            paymentMethod: 'COD',
            fullName: user?.fullName || '',
            email: user?.email || '',
        },
    });

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const onSubmit = async (data: CheckoutFormValues) => {
        setIsProcessing(true);
        try {
            const amount = total() + (total() >= 999 ? 0 : 60);
            const orderData = {
                userId: user?.id,
                guestEmail: data.email,
                guestPhone: data.phone,
                totalAmount: amount,
                paymentMethod: data.paymentMethod,
                shippingAddress: {
                    fullName: data.fullName,
                    street: data.street,
                    city: data.city,
                    state: data.state,
                    zipCode: data.zipCode,
                    phone: data.phone
                },
                items: items.map(item => ({
                    productId: typeof item.id === 'number' ? item.id : 1,
                    productName: item.name,
                    quantity: item.quantity,
                    price: item.discountPrice || item.price
                }))
            };

            // 1. Create the order on the backend
            const orderResponse = await api.post('/orders', orderData);
            const orderId = orderResponse.data.id;

            if (data.paymentMethod === 'RAZORPAY') {
                toast.loading('Initializing secure payment gateway...', { id: 'payment-toast' });
                
                const res = await loadRazorpayScript();
                if (!res) {
                    toast.error('Razorpay SDK failed to load. Are you online?', { id: 'payment-toast' });
                    setIsProcessing(false);
                    return;
                }

                // 2. Obtain real Razorpay Order ID from backend
                const razorpayOrder = await api.post('/payments/create-order', { amount: amount * 100 });
                if (razorpayOrder.data.error) {
                    toast.error(razorpayOrder.data.error, { id: 'payment-toast' });
                    setIsProcessing(false);
                    return;
                }

                const { id: rzpOrderId, amount: rzpAmount, currency, key } = razorpayOrder.data;

                const options = {
                    key: key,
                    amount: rzpAmount,
                    currency: currency,
                    name: 'ENOORA',
                    description: 'Kala Namak Rice Order',
                    order_id: rzpOrderId,
                    handler: async function (response: any) {
                        toast.loading('Verifying payment...', { id: 'payment-toast' });
                        try {
                            await api.post('/payments/verify', {
                                orderId: orderId.toString(),
                                razorpayOrderId: response.razorpay_order_id,
                                razorpayPaymentId: response.razorpay_payment_id,
                                razorpaySignature: response.razorpay_signature
                            });
                            
                            toast.success('Payment Received! Harvest confirmed.', { id: 'payment-toast' });
                            clearCart();
                            navigate(`/order-success/${orderId}`);
                        } catch (err) {
                            toast.error('Payment verification failed!', { id: 'payment-toast' });
                            setIsProcessing(false);
                        }
                    },
                    prefill: {
                        name: data.fullName,
                        email: data.email,
                        contact: data.phone
                    },
                    theme: {
                        color: '#2d3a2b'
                    },
                    modal: {
                        ondismiss: function() {
                            setIsProcessing(false);
                            toast.dismiss('payment-toast');
                        }
                    }
                };

                // Initialize the real popup
                const paymentObject = new (window as any).Razorpay(options);
                paymentObject.on('payment.failed', function (response: any) {
                    toast.error('Payment failed: ' + response.error.description, { id: 'payment-toast' });
                    setIsProcessing(false);
                });
                
                paymentObject.open();

            } else {
                toast.success('Order placed successfully!', { id: 'payment-toast' });
                clearCart();
                navigate(`/order-success/${orderId}`);
                setIsProcessing(false);
            }

        } catch (error: any) {
            console.error('Checkout failed', error);
            const errMsg = error?.response?.data?.error || 'Something went wrong during checkout. Please try again.';
            toast.error(errMsg, { id: 'payment-toast' });
            setIsProcessing(false);
        }
    };

    if (items.length === 0) {
        navigate('/shop');
        return null;
    }

    const shipping = total() >= 999 ? 0 : 60;

    return (
        <Layout>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                <h1 className="font-serif text-3xl md:text-4xl mb-2 text-center text-charcoal">Checkout</h1>
                <p className="text-warm-gray text-sm text-center mb-10">Secure checkout — your information is safe with us</p>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                    {/* Form */}
                    <div className="lg:col-span-3">
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            {/* Shipping Details */}
                            <div className="bg-white rounded-xl border border-stone/40 p-6">
                                <h2 className="font-serif text-xl mb-5 flex items-center gap-2">
                                    <span className="w-7 h-7 rounded-full bg-forest text-white text-sm flex items-center justify-center font-sans font-bold">1</span>
                                    Shipping Details
                                </h2>

                                <div className="grid grid-cols-1 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-1.5">Full Name</label>
                                        <input {...form.register('fullName')} placeholder="Enter your full name" className="input-field" />
                                        {form.formState.errors.fullName && <p className="text-red-500 text-xs mt-1">{form.formState.errors.fullName.message}</p>}
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-1.5">Email</label>
                                            <input {...form.register('email')} placeholder="you@email.com" className="input-field" />
                                            {form.formState.errors.email && <p className="text-red-500 text-xs mt-1">{form.formState.errors.email.message}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-1.5">Phone</label>
                                            <input {...form.register('phone')} placeholder="+91 98765 43210" className="input-field" />
                                            {form.formState.errors.phone && <p className="text-red-500 text-xs mt-1">{form.formState.errors.phone.message}</p>}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-1.5">Street Address</label>
                                        <input {...form.register('street')} placeholder="House No., Street, Locality" className="input-field" />
                                        {form.formState.errors.street && <p className="text-red-500 text-xs mt-1">{form.formState.errors.street.message}</p>}
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-1.5">City</label>
                                            <input {...form.register('city')} placeholder="City" className="input-field" />
                                            {form.formState.errors.city && <p className="text-red-500 text-xs mt-1">{form.formState.errors.city.message}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-1.5">State</label>
                                            <input {...form.register('state')} placeholder="State" className="input-field" />
                                            {form.formState.errors.state && <p className="text-red-500 text-xs mt-1">{form.formState.errors.state.message}</p>}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-1.5">PIN Code</label>
                                            <input {...form.register('zipCode')} placeholder="273008" className="input-field" />
                                            {form.formState.errors.zipCode && <p className="text-red-500 text-xs mt-1">{form.formState.errors.zipCode.message}</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="bg-white rounded-xl border border-stone/40 p-6">
                                <h2 className="font-serif text-xl mb-5 flex items-center gap-2">
                                    <span className="w-7 h-7 rounded-full bg-forest text-white text-sm flex items-center justify-center font-sans font-bold">2</span>
                                    Payment Method
                                </h2>

                                <div className="space-y-3">
                                    <label className="flex items-center gap-4 border border-stone/30 p-4 rounded-lg cursor-pointer hover:bg-parchment/50 transition-colors has-[:checked]:border-forest has-[:checked]:bg-forest/5">
                                        <input type="radio" value="COD" {...form.register('paymentMethod')} className="accent-forest w-4 h-4" />
                                        <div>
                                            <span className="font-medium text-sm text-charcoal">Cash on Delivery</span>
                                            <p className="text-xs text-warm-gray">Pay when your order arrives</p>
                                        </div>
                                    </label>
                                    <label className="flex items-center gap-4 border border-stone/30 p-4 rounded-lg cursor-pointer hover:bg-parchment/50 transition-colors has-[:checked]:border-forest has-[:checked]:bg-forest/5">
                                        <input type="radio" value="RAZORPAY" {...form.register('paymentMethod')} className="accent-forest w-4 h-4" />
                                        <div>
                                            <span className="font-medium text-sm text-charcoal">Pay Online (Razorpay)</span>
                                            <p className="text-xs text-warm-gray">UPI, Cards, Net Banking</p>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isProcessing}
                                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                <Lock className="w-4 h-4" />
                                {isProcessing ? 'Processing your order...' : `Place Order — ₹${total() + shipping}`}
                            </button>

                            <p className="flex items-center justify-center gap-1.5 text-xs text-warm-gray">
                                <ShieldCheck className="w-3.5 h-3.5" /> Your data is encrypted and secure
                            </p>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl border border-stone/40 p-6 sticky top-36">
                            <h3 className="font-serif text-xl mb-5">Order Summary</h3>

                            <div className="space-y-4 max-h-60 overflow-auto custom-scrollbar pr-2">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-3">
                                        <div className="w-16 h-16 flex-shrink-0 rounded-lg overflow-hidden bg-parchment">
                                            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-grow">
                                            <h4 className="text-sm font-medium text-charcoal">{item.name}</h4>
                                            <p className="text-xs text-warm-gray">{item.packSize} × {item.quantity}</p>
                                        </div>
                                        <span className="text-sm font-semibold text-charcoal whitespace-nowrap">
                                            ₹{(item.discountPrice || item.price) * item.quantity}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-stone/30 mt-5 pt-5 space-y-2 text-sm">
                                <div className="flex justify-between text-charcoal/70">
                                    <span>Subtotal</span>
                                    <span>₹{total()}</span>
                                </div>
                                <div className="flex justify-between text-charcoal/70">
                                    <span>Shipping</span>
                                    <span>{shipping === 0 ? <span className="text-forest font-medium">FREE</span> : `₹${shipping}`}</span>
                                </div>
                            </div>

                            <div className="border-t border-stone/30 mt-4 pt-4 flex justify-between items-center">
                                <span className="font-medium text-charcoal">Total</span>
                                <span className="font-serif text-2xl font-bold text-charcoal">₹{total() + shipping}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
