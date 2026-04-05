import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ShoppingBag, Star, Check, Leaf, Shield, Truck, UserCircle } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { format } from 'date-fns';
import api from '@/services/api';
import toast from 'react-hot-toast';

interface Review {
    id: number;
    userName: string;
    rating: number;
    comment: string;
    createdAt: string;
}

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    discountPrice?: number;
    imageUrl: string;
    packSize: string;
    origin: string;
    stock: number;
    averageRating: number;
    totalReviews: number;
    reviews: Review[];
}

export default function ProductPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const addItem = useCartStore((state) => state.addItem);
    const { isAuthenticated } = useAuthStore();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Review Form State
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                console.error('Failed to fetch product', error);
                toast.error('Product not found.');
                navigate('/shop');
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id, navigate]);

    const handleAddToCart = () => {
        if (product) {
            addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                discountPrice: product.discountPrice,
                imageUrl: product.imageUrl,
                packSize: product.packSize
            });
            toast.success(`${product.name} added to cart!`);
        }
    };

    const handleReviewSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isAuthenticated) {
            toast.error('Please sign in to leave a review.');
            navigate('/login');
            return;
        }

        setSubmitting(true);
        try {
            const response = await api.post(`/products/${id}/reviews`, {
                rating,
                comment
            });

            toast.success('Review submitted successfully!');
            // Prepend new review
            setProduct(prev => prev ? {
                ...prev,
                reviews: [response.data, ...prev.reviews],
                totalReviews: prev.totalReviews + 1
            } : null);
            setComment('');
            setRating(5);
        } catch (error: any) {
            console.error('Failed to submit review', error);
            toast.error(error.response?.data?.message || 'Failed to submit review.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <Layout>
                <div className="flex justify-center items-center min-h-[50vh]">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-forest"></div>
                </div>
            </Layout>
        );
    }

    if (!product) return null;

    const savingsPercent = product.discountPrice
        ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
        : 0;

    return (
        <Layout>
            <div className="bg-cream min-h-screen py-10">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Product Top Section */}
                    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-stone/30 flex flex-col md:flex-row mb-12">
                        {/* Image Left */}
                        <div className="w-full md:w-1/2 md:border-r border-stone/30 relative bg-parchment">
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover min-h-[400px]" />
                            {savingsPercent > 0 && (
                                <div className="absolute top-6 right-6 bg-saffron text-white font-bold px-4 py-2 rounded-full shadow-md">
                                    Save {savingsPercent}%
                                </div>
                            )}
                        </div>

                        {/* Details Right */}
                        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                            <div className="mb-2 flex items-center justify-between">
                                <span className="bg-forest/10 text-forest text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                    {product.packSize}
                                </span>
                                <div className="flex items-center gap-1 text-saffron">
                                    <Star className="w-5 h-5 fill-current" />
                                    <span className="text-charcoal font-bold">{product.averageRating || 'New'}</span>
                                    <span className="text-charcoal/50 text-sm">({product.totalReviews} reviews)</span>
                                </div>
                            </div>

                            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal mb-4">
                                {product.name}
                            </h1>

                            <p className="text-charcoal/70 text-base md:text-lg leading-relaxed mb-6">
                                {product.description}
                            </p>

                            <div className="flex flex-col gap-3 mb-8 bg-parchment/50 p-4 rounded-xl border border-stone/50">
                                <div className="flex items-center gap-3 text-sm text-forest font-medium">
                                    <Truck className="w-5 h-5" /> Direct delivery from {product.origin}
                                </div>
                                <div className="flex items-center gap-3 text-sm text-forest font-medium">
                                    <Shield className="w-5 h-5" /> 100% Authentic GI Tagged Heritage Grain
                                </div>
                                <div className="flex items-center gap-3 text-sm text-forest font-medium">
                                    <Leaf className="w-5 h-5" /> Chemical-free cultivation
                                </div>
                            </div>

                            <div className="flex items-end justify-between mt-auto pt-6 border-t border-stone/30">
                                <div>
                                    {product.discountPrice && (
                                        <span className="text-warm-gray line-through text-lg block">₹{product.price}</span>
                                    )}
                                    <span className="font-bold text-4xl text-charcoal">₹{product.discountPrice || product.price}</span>
                                </div>

                                <button
                                    onClick={handleAddToCart}
                                    disabled={product.stock <= 0}
                                    className="bg-forest text-white px-8 py-4 uppercase tracking-wider font-bold hover:bg-forest-light transition-all active:scale-95 rounded-xl flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <ShoppingBag className="w-5 h-5" />
                                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Reviews Section */}
                    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-stone/30">
                        <h2 className="font-serif text-2xl md:text-3xl text-charcoal mb-8 border-b border-stone/30 pb-4">
                            Community Harvest Notes ({product.totalReviews})
                        </h2>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                            {/* Write a Review - Left Column */}
                            <div className="lg:col-span-1 bg-parchment/30 p-6 rounded-2xl border border-stone/50 h-fit">
                                <h3 className="font-serif text-xl mb-4 text-forest">Share Your Experience</h3>
                                <form onSubmit={handleReviewSubmit} className="space-y-5">
                                    <div>
                                        <label className="block text-sm font-medium text-charcoal/70 mb-2">Rating</label>
                                        <div className="flex gap-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    type="button"
                                                    key={star}
                                                    onClick={() => setRating(star)}
                                                    className="focus:outline-none transition-transform hover:scale-110"
                                                >
                                                    <Star className={`w-8 h-8 ${rating >= star ? 'fill-saffron text-saffron' : 'text-stone'}`} />
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-charcoal/70 mb-2">Your Review</label>
                                        <textarea
                                            value={comment}
                                            onChange={(e) => setComment(e.target.value)}
                                            required
                                            rows={4}
                                            placeholder="Tell others what you loved about this rice..."
                                            className="w-full input-field resize-none"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="w-full bg-forest text-white py-3 rounded-lg font-bold tracking-wide hover:bg-forest-light transition-colors disabled:opacity-70"
                                    >
                                        {submitting ? 'Submitting...' : 'Submit Review'}
                                    </button>
                                    {!isAuthenticated && (
                                        <p className="text-xs text-center text-charcoal/50 mt-2">
                                            You must be signed in to leave a review.
                                        </p>
                                    )}
                                </form>
                            </div>

                            {/* Reviews List - Right Column */}
                            <div className="lg:col-span-2 space-y-6">
                                {product.reviews && product.reviews.length > 0 ? (
                                    product.reviews.map((review) => (
                                        <div key={review.id} className="bg-white p-6 rounded-2xl border border-stone/50 hover:border-forest/30 transition-colors">
                                            <div className="flex justify-between items-start mb-3">
                                                <div className="flex items-center gap-3">
                                                    <UserCircle className="w-10 h-10 text-stone" />
                                                    <div>
                                                        <h4 className="font-bold text-charcoal">{review.userName || 'Anonymous Member'}</h4>
                                                        <p className="text-xs text-charcoal/50">{format(new Date(review.createdAt), 'MMM dd, yyyy')}</p>
                                                    </div>
                                                </div>
                                                <div className="flex gap-1">
                                                    {[...Array(5)].map((_, i) => (
                                                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-saffron text-saffron' : 'text-stone/30'}`} />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-charcoal/80 leading-relaxed pl-13">
                                                {review.comment}
                                            </p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-12 bg-parchment/20 rounded-2xl border border-dashed border-stone">
                                        <Star className="w-12 h-12 text-stone/40 mx-auto mb-3" />
                                        <p className="text-charcoal/60 font-medium">No reviews yet.</p>
                                        <p className="text-sm text-charcoal/40 mt-1">Be the first to share your harvest experience!</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
