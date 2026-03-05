import { Layout } from '@/components/layout/Layout';
import { Leaf, BookOpen, Microscope, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function StoryPage() {
    return (
        <Layout>
            {/* Hero */}
            <section className="relative py-24 md:py-32 bg-parchment overflow-hidden">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 bg-forest/10 px-4 py-2 rounded-full mb-6">
                        <BookOpen className="w-4 h-4 text-forest" />
                        <span className="text-xs tracking-[0.15em] uppercase font-semibold text-forest">Our Story</span>
                    </div>
                    <h1 className="font-serif text-4xl md:text-6xl text-charcoal leading-tight mb-6">
                        Rooted in Heritage.<br />
                        <span className="italic text-gold">Designed for the World.</span>
                    </h1>
                    <p className="text-charcoal/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light">
                        ENORA is a heritage wellness food brand dedicated to protecting rare grains and bringing them to the modern table with integrity.
                    </p>
                </div>
            </section>

            {/* The Brand */}
            <section className="section-padding bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <img
                                src="https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?auto=format&fit=crop&q=80&w=800"
                                alt="Rice paddies"
                                className="w-full rounded-2xl shadow-elegant-lg"
                            />
                        </div>
                        <div>
                            <h2 className="section-heading mb-6">When a Grain Carries History</h2>
                            <p className="text-charcoal/70 leading-relaxed mb-5">
                                We begin with <strong>Kala Namak Rice</strong> — a centuries-old aromatic rice known for its distinctive fragrance, nutritional depth, and cultural legacy. Our approach is simple: preserve what nature perfected, and present it without compromise.
                            </p>
                            <p className="text-charcoal/70 leading-relaxed">
                                Kala Namak Rice holds a unique place in Indian history. Grown in regions associated with ancient trade routes and spiritual traditions, it is believed to have been cultivated during the time of the Buddha and preserved through centuries of mindful agriculture.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Cultural Legacy */}
            <section className="section-padding bg-parchment">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1">
                            <div className="inline-flex items-center gap-2 mb-4">
                                <Leaf className="w-5 h-5 text-forest" />
                                <span className="text-xs tracking-[0.15em] uppercase font-semibold text-forest">Cultural Legacy</span>
                            </div>
                            <h2 className="section-heading mb-6">A Gift from the Buddha</h2>
                            <p className="text-charcoal/70 leading-relaxed mb-5">
                                Legend has it that when Lord Buddha visited Kapilvastu for the first time after enlightenment, he gifted the villagers of this region a distinct variety of aromatic rice. He told them, <em>"The aroma of this rice will remind people of me."</em>
                            </p>
                            <p className="text-charcoal/70 leading-relaxed">
                                Even today, this rare grain carries a unique aroma reminiscent of fresh rain on dry earth. Recognized by the Government of India with a GI Tag, this rice can only be authentically grown in the specific micro-climate of Siddharthnagar and surrounding districts in Uttar Pradesh.
                            </p>
                        </div>
                        <div className="order-1 lg:order-2">
                            <img
                                src="https://images.unsplash.com/photo-1551779074-b1d98aeab02d?auto=format&fit=crop&q=80&w=800"
                                alt="Heritage grain"
                                className="w-full rounded-2xl shadow-elegant-lg"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Wellness Perspective */}
            <section className="section-padding bg-white">
                <div className="max-w-5xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 bg-forest/10 px-4 py-2 rounded-full mb-6">
                        <Microscope className="w-4 h-4 text-forest" />
                        <span className="text-xs tracking-[0.15em] uppercase font-semibold text-forest">Wellness Perspective</span>
                    </div>
                    <h2 className="section-heading mb-6">Why Kala Namak Rice?</h2>
                    <p className="text-charcoal/70 leading-relaxed max-w-3xl mx-auto mb-12">
                        Unlike heavily processed modern rice varieties, Kala Namak retains its natural antioxidants, essential minerals, and characteristic aroma — making it a grain that nourishes without excess.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { stat: '7.16g', label: 'Protein per 100g', desc: 'Complete amino acid profile' },
                            { stat: 'Only', label: 'Rice with Vitamin A', desc: 'Natural beta-carotene' },
                            { stat: 'NABL', label: 'Lab Certified', desc: 'Equinox Labs verified' },
                            { stat: 'GI', label: 'Tagged Authenticity', desc: 'Certified geographical origin' },
                        ].map((item, i) => (
                            <div key={i} className="bg-parchment rounded-xl p-6 text-center">
                                <p className="font-serif text-2xl font-bold text-forest mb-1">{item.stat}</p>
                                <p className="text-sm font-semibold text-charcoal mb-1">{item.label}</p>
                                <p className="text-xs text-warm-gray">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Revival */}
            <section className="py-16 bg-forest text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="font-serif text-2xl md:text-3xl mb-4">Revival Through Research & Dedication</h3>
                    <p className="text-white/70 leading-relaxed mb-6 max-w-2xl mx-auto">
                        The preservation and revival of Kala Namak Rice owes much to the tireless work of Prof. Ram Chet Chaudhary,
                        Chairman of PRDF (Participatory Rural Development Foundation). Through decades of dedicated research and farmer
                        collaboration, Prof. Chaudhary has been instrumental in preventing this heritage grain from extinction.
                    </p>
                    <a href="https://www.prdf-agri.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gold-light hover:text-white transition-colors text-sm font-semibold uppercase tracking-wider">
                        Learn More About PRDF <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </section>

            {/* Key Features List */}
            <section className="section-padding bg-cream">
                <div className="max-w-4xl mx-auto">
                    <h2 className="section-heading text-center mb-12">What Sets Us Apart</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: 'Lab-Verified Nutritional Profile', desc: 'Tested by Equinox Labs (NABL Accredited). All nutritional values verified through standardized FSSAI and AOAC methods.' },
                            { title: 'Naturally Aromatic', desc: 'The signature fragrance of Kala Namak is inherent to the grain — not added, enhanced, or engineered.' },
                            { title: 'Seasonally Grown', desc: 'Cultivated once a year in native-growing regions, respecting natural cycles and soil health.' },
                            { title: 'Minimal Processing', desc: 'No forced polishing or artificial treatments. Just careful cleaning and grading to retain the grain\'s natural character.' },
                            { title: 'Farm-Linked Sourcing', desc: 'Sourced directly from traditional farming communities that have preserved this grain for generations.' },
                            { title: 'Complete Amino Acids', desc: 'Contains rare amino acids typically found only in animal proteins — exceptionally valuable for vegan diets.' },
                        ].map((item, i) => (
                            <div key={i} className="flex gap-4">
                                <div className="w-8 h-8 rounded-full bg-forest/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <Leaf className="w-4 h-4 text-forest" />
                                </div>
                                <div>
                                    <h4 className="font-serif text-lg font-semibold text-charcoal mb-1">{item.title}</h4>
                                    <p className="text-charcoal/60 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-white text-center border-t border-stone">
                <div className="max-w-2xl mx-auto px-4">
                    <h2 className="font-serif text-3xl mb-4 text-charcoal">Taste the Heritage</h2>
                    <p className="text-warm-gray mb-8">Experience the grain that has nourished generations.</p>
                    <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
                        Shop Kala Namak Rice <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </Layout>
    );
}
