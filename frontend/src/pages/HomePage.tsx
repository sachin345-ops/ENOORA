import { Layout } from '@/components/layout/Layout';
import { ArrowRight, Leaf, ShieldCheck, Sun, Microscope, Dna, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';

export default function HomePage() {
    const addItem = useCartStore((state) => state.addItem);

    const handleAddToCart = (product: typeof products[0]) => {
        addItem(product);
        toast.success(`${product.packSize} pack added to cart!`);
    };

    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden -mt-28">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?auto=format&fit=crop&q=80&w=2070"
                        alt="Lush paddy fields at sunrise"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
                </div>

                <div className="relative z-10 text-center text-white px-4 max-w-4xl animate-fade-in">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-8 border border-white/20">
                        <Leaf className="w-4 h-4 text-gold-light" />
                        <span className="text-xs tracking-[0.2em] uppercase font-medium">Ancient Heritage Rice</span>
                    </div>

                    <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl mb-6 tracking-tight leading-[1.1]">
                        Ancient Aromatic Rice,
                        <br />
                        <span className="text-gold-light italic">Cultivated for Modern Wellness</span>
                    </h1>

                    <p className="text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto text-white/80 leading-relaxed">
                        The only rice variety naturally containing Vitamin A. Heritage grain from Buddhist lore,
                        scientifically verified. Sourced directly from traditional farming communities.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/shop" className="btn-primary !bg-forest text-white inline-flex items-center justify-center gap-2">
                            Shop the Harvest <ArrowRight className="w-4 h-4" />
                        </Link>
                        {/* <Link to="/story" className="btn-secondary !border-white/40 !text-white hover:!bg-white/10 inline-flex items-center justify-center">
                            Our Story
                        </Link> */}
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-pulse-soft">
                    <div className="w-6 h-10 rounded-full border-2 border-white/40 flex justify-center pt-2">
                        <div className="w-1 h-3 bg-white/60 rounded-full animate-slide-up" />
                    </div>
                </div>
            </section>

            {/* Trust Badges */}
            <section className="py-16 bg-white border-b border-stone">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
                        {[
                            { icon: ShieldCheck, title: 'GI Tagged', desc: 'Certified Origin' },
                            { icon: Microscope, title: 'Lab Verified', desc: 'NABL Accredited' },
                            { icon: Leaf, title: 'Farm Direct', desc: 'No Middlemen' },
                            { icon: Dna, title: 'Vitamin A Rich', desc: 'Naturally Occurring' },
                            { icon: Sun, title: 'Heritage Grain', desc: 'Buddhist Legacy' },
                        ].map((badge, i) => (
                            <div key={i} className="flex flex-col items-center group">
                                <div className="w-14 h-14 rounded-full bg-forest/10 flex items-center justify-center mb-3 group-hover:bg-forest/20 transition-colors">
                                    <badge.icon className="w-6 h-6 text-forest" />
                                </div>
                                <h3 className="font-sans text-sm font-semibold text-charcoal mb-0.5">{badge.title}</h3>
                                <p className="text-warm-gray text-xs">{badge.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Product Showcase */}
            <section className="section-padding bg-cream">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-14">
                        <h2 className="section-heading">Our Harvest</h2>
                        <p className="section-subheading">One grain, three sizes. Choose the pack that suits your kitchen.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {products.map((product, idx) => (
                            <div key={product.id} className={`group bg-white rounded-2xl overflow-hidden card-hover border border-stone/50 ${idx === 1 ? 'md:-translate-y-4 ring-2 ring-forest/20' : ''}`}>
                                {idx === 1 && (
                                    <div className="bg-forest text-white text-center py-2 text-xs font-bold uppercase tracking-[0.15em]">
                                        ★ Most Popular
                                    </div>
                                )}
                                <div className="aspect-[4/3] overflow-hidden bg-parchment relative img-zoom">
                                    <img
                                        src={product.imageUrl}
                                        alt={`${product.name} ${product.packSize}`}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-3 left-3 flex gap-2">
                                        {product.features.slice(0, 2).map((f) => (
                                            <span key={f} className="badge bg-white/90 backdrop-blur-sm text-charcoal shadow-sm">
                                                {f}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <h3 className="font-serif text-lg font-semibold group-hover:text-forest transition-colors">{product.name}</h3>
                                            <span className="text-warm-gray text-sm">{product.packSize} Pack</span>
                                        </div>
                                    </div>

                                    <p className="text-charcoal/60 text-sm mb-5 line-clamp-2 leading-relaxed">{product.description}</p>

                                    <div className="flex justify-between items-end">
                                        <div>
                                            {product.discountPrice && (
                                                <span className="text-warm-gray text-sm line-through mr-2">₹{product.price}</span>
                                            )}
                                            <span className="font-bold text-xl text-charcoal">₹{product.discountPrice || product.price}</span>
                                        </div>
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            className="bg-forest text-white px-5 py-2.5 text-xs uppercase tracking-[0.12em] font-semibold hover:bg-forest-light transition-all active:scale-95 rounded-lg"
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <Link to="/shop" className="inline-flex items-center gap-2 text-forest font-semibold text-sm uppercase tracking-[0.12em] hover:text-gold transition-colors border-b-2 border-forest/30 hover:border-gold/30 pb-1">
                            View All Products <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* About / Brand Story */}
            <section className="section-padding bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1">
                            <div className="inline-flex items-center gap-2 bg-forest/10 px-4 py-2 rounded-full mb-6">
                                <Sparkles className="w-4 h-4 text-forest" />
                                <span className="text-xs tracking-[0.15em] uppercase font-semibold text-forest">Rooted in Heritage</span>
                            </div>
                            <h2 className="section-heading mb-6">When a Grain<br />Carries History</h2>
                            <p className="text-charcoal/70 leading-relaxed mb-6">
                                ENORA is a heritage wellness food brand dedicated to protecting rare grains and bringing them to the modern table with integrity. We begin with Kala Namak Rice — a centuries-old aromatic rice known for its distinctive fragrance, nutritional depth, and cultural legacy.
                            </p>
                            <p className="text-charcoal/70 leading-relaxed mb-8">
                                Kala Namak Rice holds a unique place in Indian history. Grown in regions associated with ancient trade routes and spiritual traditions, it is believed to have been cultivated during the time of the Buddha and preserved through centuries of mindful agriculture.
                            </p>
                            {/* <Link to="/story" className="btn-secondary inline-flex items-center gap-2">
                                Read Our Full Story <ArrowRight className="w-4 h-4" />
                            </Link> */}
                        </div>
                        <div className="order-1 lg:order-2">
                            <div className="relative">
                                <img
                                    src="https://images.unsplash.com/photo-1551779074-b1d98aeab02d?auto=format&fit=crop&q=80&w=800"
                                    alt="Heritage rice grains"
                                    className="w-full rounded-2xl shadow-elegant-lg"
                                />
                                <div className="absolute -bottom-6 -left-6 bg-forest text-white p-6 rounded-xl shadow-forest hidden md:block">
                                    <p className="text-3xl font-serif font-bold">2000+</p>
                                    <p className="text-sm text-white/80">Years of Heritage</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Kala Namak */}
            <section className="section-padding bg-parchment">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-14">
                        <h2 className="section-heading">Why Kala Namak Rice</h2>
                        <p className="section-subheading">Ancient wisdom meets modern nutrition science.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            {
                                icon: '🧬',
                                title: 'Complete Amino Acids',
                                desc: 'Contains rare amino acids typically found only in animal proteins. Ideal for vegan and plant-based diets with 7.16g protein per 100g.',
                            },
                            {
                                icon: '🌟',
                                title: 'Natural Vitamin A',
                                desc: 'The only rice variety in the world that naturally contains Vitamin A (Beta-carotene) — invaluable for populations at risk of deficiency.',
                            },
                            {
                                icon: '🌾',
                                title: 'Naturally Aromatic',
                                desc: 'The signature fragrance of Kala Namak is inherent to the grain — not added, enhanced, or engineered. Pure nature.',
                            },
                            {
                                icon: '🏔️',
                                title: 'Cultural Legacy',
                                desc: 'Believed to have been cultivated during the time of the Buddha, preserved through centuries of mindful agriculture in the Indo-Gangetic plains.',
                            },
                        ].map((feature, i) => (
                            <div key={i} className="bg-white rounded-xl p-7 card-hover border border-stone/30">
                                <div className="text-3xl mb-4">{feature.icon}</div>
                                <h3 className="font-serif text-lg font-semibold mb-3 text-charcoal">{feature.title}</h3>
                                <p className="text-charcoal/60 text-sm leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lab Certification Banner */}
            <section className="py-16 bg-forest text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <Microscope className="w-10 h-10 mx-auto mb-4 opacity-80" />
                    <h3 className="font-serif text-2xl md:text-3xl mb-3">Laboratory Certified</h3>
                    <p className="text-white/70 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                        All nutritional values verified by Equinox Labs Private Limited (NABL Accredited).
                        Tested through standardized methods (FSSAI Manual, AOAC). Report No: EQNX:001:NL:26:01:06618.
                    </p>
                </div>
            </section>
        </Layout>
    );
}
