import { Layout } from '@/components/layout/Layout';
import { useCartStore } from '@/store/cartStore';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CartPage() {
    const { items, removeItem, updateQuantity, total, itemCount, clearCart } = useCartStore();

    if (items.length === 0) {
        return (
            <Layout>
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
                    <div className="w-24 h-24 rounded-full bg-stone/50 flex items-center justify-center mb-6">
                        <ShoppingBag className="w-10 h-10 text-warm-gray" />
                    </div>
                    <h2 className="font-serif text-3xl mb-3 text-charcoal">Your Cart is Empty</h2>
                    <p className="text-warm-gray mb-8 max-w-md">You haven't added any heritage grains yet. Explore our farm-fresh Kala Namak Rice collection.</p>
                    <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
                        <Leaf className="w-4 h-4" /> Start Shopping
                    </Link>
                </div>
            </Layout>
        );
    }

    const savings = items.reduce((acc, item) => {
        if (item.discountPrice) {
            return acc + (item.price - item.discountPrice) * item.quantity;
        }
        return acc;
    }, 0);

    return (
        <Layout>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="font-serif text-3xl md:text-4xl text-charcoal">Your Cart</h1>
                        <p className="text-warm-gray text-sm mt-1">{itemCount()} item{itemCount() !== 1 ? 's' : ''} in your cart</p>
                    </div>
                    <button
                        onClick={clearCart}
                        className="text-sm text-warm-gray hover:text-red-500 transition-colors underline underline-offset-4"
                    >
                        Clear Cart
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item) => (
                            <div key={item.id} className="bg-white rounded-xl border border-stone/40 p-4 md:p-6 flex flex-col sm:flex-row gap-4 card-hover">
                                {/* Image */}
                                <div className="w-full sm:w-28 h-28 flex-shrink-0 rounded-lg overflow-hidden bg-parchment img-zoom">
                                    <img
                                        src={item.imageUrl}
                                        alt={item.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Details */}
                                <div className="flex-grow flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-serif text-lg font-semibold text-charcoal">{item.name}</h3>
                                                <span className="text-xs text-forest bg-forest/10 px-2 py-0.5 rounded-full font-medium">{item.packSize}</span>
                                            </div>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="text-warm-gray hover:text-red-500 transition-colors p-1.5 rounded-lg hover:bg-red-50"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-end mt-4">
                                        {/* Quantity */}
                                        <div className="flex items-center border border-stone/40 rounded-lg overflow-hidden">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                                className="px-3 py-2 text-charcoal/60 hover:text-charcoal hover:bg-stone/30 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                            >
                                                <Minus className="w-3.5 h-3.5" />
                                            </button>
                                            <span className="px-4 py-2 text-sm font-semibold text-charcoal min-w-[40px] text-center border-x border-stone/40">
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="px-3 py-2 text-charcoal/60 hover:text-charcoal hover:bg-stone/30 transition-colors"
                                            >
                                                <Plus className="w-3.5 h-3.5" />
                                            </button>
                                        </div>

                                        {/* Price */}
                                        <div className="text-right">
                                            {item.discountPrice && (
                                                <span className="text-warm-gray text-xs line-through block">₹{item.price * item.quantity}</span>
                                            )}
                                            <span className="font-bold text-lg text-charcoal">
                                                ₹{(item.discountPrice || item.price) * item.quantity}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl border border-stone/40 p-6 sticky top-36">
                            <h3 className="font-serif text-xl mb-5 text-charcoal">Order Summary</h3>

                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-charcoal/70">
                                    <span>Subtotal ({itemCount()} items)</span>
                                    <span>₹{total()}</span>
                                </div>
                                {savings > 0 && (
                                    <div className="flex justify-between text-forest">
                                        <span>You're saving</span>
                                        <span className="font-semibold">-₹{savings}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-charcoal/70">
                                    <span>Shipping</span>
                                    <span>{total() >= 999 ? <span className="text-forest font-medium">FREE</span> : '₹60'}</span>
                                </div>
                            </div>

                            <div className="border-t border-stone/30 mt-5 pt-5 flex justify-between items-center">
                                <span className="text-sm font-medium text-charcoal/60 uppercase tracking-wider">Total</span>
                                <span className="font-serif text-2xl font-bold text-charcoal">
                                    ₹{total() + (total() >= 999 ? 0 : 60)}
                                </span>
                            </div>

                            {total() < 999 && (
                                <p className="text-xs text-saffron mt-3 text-center">
                                    Add ₹{999 - total()} more for free shipping!
                                </p>
                            )}

                            <Link
                                to="/checkout"
                                className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
                            >
                                Proceed to Checkout <ArrowRight className="w-4 h-4" />
                            </Link>

                            <a
                                href={`https://wa.me/919794954020?text=Hi! I'd like to order Kala Namak Rice. My cart total is ₹${total()}.`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full mt-3 flex items-center justify-center gap-2 border-2 border-green-600 text-green-700 px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-green-50 transition-colors rounded-none"
                            >
                                💬 Order via WhatsApp
                            </a>

                            <Link to="/shop" className="block text-center text-sm text-warm-gray hover:text-forest transition-colors mt-4 underline underline-offset-4">
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
