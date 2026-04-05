import { useEffect, useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { useCartStore } from '@/store/cartStore';
import { ShoppingBag, Check, Leaf, Shield, Truck, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '@/services/api';

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    discountPrice?: number;
    imageUrl: string;
    packSize: string;
    origin: string;
    averageRating?: number;
    totalReviews?: number;
}

export default function ShopPage() {
    const addItem = useCartStore((state) => state.addItem);
    const itemCount = useCartStore((state) => state.itemCount);

    // Switch to API data
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await api.get('/products');
                setProducts(response.data);
            } catch (error) {
                console.error("Failed to load products", error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const handleAddToCart = (e: React.MouseEvent, product: Product) => {
        // Prevent clicking the card link when adding to cart
        e.preventDefault();
        e.stopPropagation();

        // For compatibility with CartStore which might expect specific types,
        // although TS will complain if types don't match. 
        addItem(product as any);
    };

    return (
        <Layout>
            {/* Page Header */}
            <section className="bg-parchment py-12 md:py-16 border-b border-stone">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="section-heading mb-3">Shop Kala Namak Rice</h1>
                    <p className="section-subheading mt-0">
                        One product. Three sizes. Pure heritage grain, directly from the farms of Gorakhpur.
                    </p>
                </div>
            </section>

            {/* Info Banner */}
            <div className="bg-forest/5 border-b border-forest/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm text-forest">
                        <span className="flex items-center gap-2"><Truck className="w-4 h-4" /> Free delivery above ₹999</span>
                        <span className="flex items-center gap-2"><Shield className="w-4 h-4" /> Lab Verified Quality</span>
                        <span className="flex items-center gap-2"><Leaf className="w-4 h-4" /> Farm-Linked Sourcing</span>
                    </div>
                </div>
            </div>

            {/* Products */}
            <section className="section-padding bg-cream min-h-screen">
                <div className="max-w-6xl mx-auto">
                    {loading ? (
                        <div className="flex justify-center items-center py-24">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-forest"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                            {products.map((product, idx) => {
                                const savingsPercent = product.discountPrice
                                    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
                                    : 0;

                                return (
                                    <Link
                                        to={`/product/${product.id}`}
                                        key={product.id}
                                        className={`block group bg-white rounded-2xl overflow-hidden card-hover border transition-all duration-500 hover:border-forest/50 ${idx === 1
                                            ? 'border-forest/30 ring-2 ring-forest/10 md:-translate-y-2'
                                            : 'border-stone/50'
                                            }`}
                                    >
                                        {/* Badge */}
                                        {idx === 1 && (
                                            <div className="bg-forest text-white text-center py-2.5 text-xs font-bold uppercase tracking-[0.2em]">
                                                ★ Best Seller
                                            </div>
                                        )}

                                        {/* Image */}
                                        <div className="aspect-square overflow-hidden bg-parchment relative img-zoom">
                                            <img
                                                src={product.imageUrl}
                                                alt={`${product.name} - ${product.packSize}`}
                                                className="w-full h-full object-cover"
                                            />
                                            {savingsPercent > 0 && (
                                                <div className="absolute top-4 right-4 bg-saffron text-white text-xs font-bold px-3 py-1.5 rounded-full">
                                                    Save {savingsPercent}%
                                                </div>
                                            )}
                                        </div>

                                        {/* Details */}
                                        <div className="p-6">
                                            <div className="flex items-start justify-between mb-1">
                                                <h3 className="font-serif text-xl font-semibold group-hover:text-forest transition-colors">
                                                    {product.name}
                                                </h3>
                                                <span className="text-xs font-bold bg-forest/10 text-forest px-3 py-1 rounded-full whitespace-nowrap ml-2">
                                                    {product.packSize}
                                                </span>
                                            </div>

                                            {/* Reviews Summary */}
                                            <div className="flex items-center gap-1.5 mb-3 text-sm">
                                                <Star className={`w-4 h-4 ${product.averageRating && product.averageRating > 0 ? 'fill-saffron text-saffron' : 'text-stone/40'}`} />
                                                <span className="font-semibold text-charcoal">{product.averageRating || 'New'}</span>
                                                <span className="text-charcoal/50">({product.totalReviews || 0})</span>
                                            </div>

                                            <p className="text-charcoal/60 text-sm mb-4 leading-relaxed line-clamp-2">
                                                {product.description}
                                            </p>

                                            {/* Price & CTA */}
                                            <div className="flex items-end justify-between pt-4 border-t border-stone/30">
                                                <div>
                                                    {product.discountPrice && (
                                                        <span className="text-warm-gray text-sm line-through block">₹{product.price}</span>
                                                    )}
                                                    <span className="font-bold text-2xl text-charcoal">₹{product.discountPrice || product.price}</span>
                                                </div>
                                                <button
                                                    onClick={(e) => handleAddToCart(e, product)}
                                                    className="bg-forest text-white px-5 py-3 text-xs uppercase tracking-[0.1em] font-bold hover:bg-forest-light transition-all active:scale-95 rounded-lg flex items-center gap-2 z-10"
                                                >
                                                    <ShoppingBag className="w-4 h-4" />
                                                    Add to Cart
                                                </button>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}

                    {/* Floating Cart Button */}
                    {itemCount() > 0 && (
                        <Link
                            to="/cart"
                            className="fixed bottom-6 right-6 bg-forest text-white px-6 py-3.5 rounded-full shadow-forest flex items-center gap-3 z-40 hover:bg-forest-light transition-all animate-scale-in"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            <span className="font-semibold text-sm">View Cart ({itemCount()})</span>
                        </Link>
                    )}
                </div>
            </section>

            {/* Product Story */}
            <section className="py-16 bg-white border-t border-stone">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <h2 className="font-serif text-2xl md:text-3xl mb-4">About Kala Namak Rice</h2>
                    <p className="text-charcoal/70 leading-relaxed mb-3">
                        A naturally aromatic heritage rice cultivated for centuries in the Indo-Gangetic plains.
                        Valued for its subtle fragrance, mineral richness, and gentle texture, Kala Namak offers
                        a balanced alternative to modern refined grains.
                    </p>
                    <p className="text-charcoal/50 text-sm">
                        Unlike heavily processed modern rice varieties, Kala Namak retains its natural antioxidants,
                        essential minerals, and characteristic aroma — making it a grain that nourishes without excess.
                    </p>
                </div>
            </section>
        </Layout>
    );
}
