import { Layout } from '@/components/layout/Layout';
import { Link } from 'react-router-dom';
import {
    Award,
    Sparkles,
    Zap,
    BookOpen,
    CheckCircle2
} from 'lucide-react';

export default function MembershipPage() {
    return (
        <Layout>
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-forest">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-charcoal/40 mix-blend-multiply z-10"></div>
                    <img
                        src="https://images.unsplash.com/photo-1536633390841-35436662e783?auto=format&fit=crop&q=80&w=2000"
                        alt="Farmland"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="relative z-20 text-center px-4 max-w-3xl">
                    <span className="inline-flex items-center gap-1.5 bg-white/20 text-white text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-1.5 rounded-full mb-6 backdrop-blur-md">
                        <Sparkles className="w-3 h-3 text-white" /> The Heritage Club
                    </span>
                    <h1 className="font-serif text-5xl md:text-6xl text-white mb-6 leading-tight">A community for the <br /><span className="italic">ancient soul</span></h1>
                    <p className="text-white/90 text-lg md:text-xl font-light mb-10 leading-relaxed">
                        Join an exclusive group of heritage grain enthusiasts committed to traditional farming and premium wellness.
                    </p>
                    <Link to="/register" className="btn-primary-white shadow-xl shadow-forest/20">
                        Join the Club — Free Membership
                    </Link>
                </div>
            </section>

            {/* Core Benefits */}
            <section className="py-24 bg-parchment/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="font-serif text-4xl text-charcoal mb-4">Member Privileges</h2>
                        <p className="text-warm-gray max-w-2xl mx-auto">Beyond the bag. Membership is your key to a deeper connection with the farm and the heritage of Kala Namak rice.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Points */}
                        <div className="bg-white p-10 rounded-3xl border border-stone/30 shadow-sm hover:shadow-xl hover:shadow-stone/10 transition-all duration-500 group">
                            <div className="w-14 h-14 bg-forest/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                <Award className="w-7 h-7 text-forest" />
                            </div>
                            <h3 className="font-serif text-2xl text-charcoal mb-4">Heritage Points</h3>
                            <p className="text-warm-gray text-sm leading-relaxed mb-6">
                                Earn points on every kilogram of rice harvested. Redeem your points for exclusive discounts and limited-edition sustainable packaging.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-2 text-xs text-charcoal/70"><CheckCircle2 className="w-3.5 h-3.5 text-forest" /> 1 Point per ₹10 spent</li>
                                <li className="flex items-center gap-2 text-xs text-charcoal/70"><CheckCircle2 className="w-3.5 h-3.5 text-forest" /> Redeem on any order</li>
                            </ul>
                        </div>

                        {/* Early Access */}
                        <div className="bg-white p-10 rounded-3xl border border-stone/30 shadow-sm hover:shadow-xl hover:shadow-stone/10 transition-all duration-500 group">
                            <div className="w-14 h-14 bg-forest/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                <Zap className="w-7 h-7 text-forest" />
                            </div>
                            <h3 className="font-serif text-2xl text-charcoal mb-4">Priority Harvest</h3>
                            <p className="text-warm-gray text-sm leading-relaxed mb-6">
                                Be the first to know when a fresh harvest is ready. Get priority access to rare, limited-quantity varieties before they become available to the public.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-2 text-xs text-charcoal/70"><CheckCircle2 className="w-3.5 h-3.5 text-forest" /> 24-hour head start</li>
                                <li className="flex items-center gap-2 text-xs text-charcoal/70"><CheckCircle2 className="w-3.5 h-3.5 text-forest" /> Reserve limited stock</li>
                            </ul>
                        </div>

                        {/* Knowledge */}
                        <div className="bg-white p-10 rounded-3xl border border-stone/30 shadow-sm hover:shadow-xl hover:shadow-stone/10 transition-all duration-500 group">
                            <div className="w-14 h-14 bg-forest/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                <BookOpen className="w-7 h-7 text-forest" />
                            </div>
                            <h3 className="font-serif text-2xl text-charcoal mb-4">Ancient Wisdom</h3>
                            <p className="text-warm-gray text-sm leading-relaxed mb-6">
                                Exclusive library of traditional recipes, scientific reports on Vitamin A content, and direct insights into our regenerative farming practices.
                            </p>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-2 text-xs text-charcoal/70"><CheckCircle2 className="w-3.5 h-3.5 text-forest" /> Video tutorials</li>
                                <li className="flex items-center gap-2 text-xs text-charcoal/70"><CheckCircle2 className="w-3.5 h-3.5 text-forest" /> Farm lab reports</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Loyalty Levels */}
            <section className="py-24 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl text-charcoal">Loyalty Tiers</h2>
                        <p className="text-warm-gray text-sm mt-3">The more you contribute, the deeper your connection with the heritage.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 rounded-3xl border border-stone/20 bg-parchment/20">
                            <h4 className="font-serif text-xl mb-2">Basic Member</h4>
                            <p className="text-xs text-warm-gray mb-6">Your entry into the world of heritage grains</p>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-sm font-medium border-b border-stone/10 pb-2">
                                    <span>Welcome Discount</span>
                                    <span className="text-forest">10% OFF</span>
                                </div>
                                <div className="flex justify-between items-center text-sm border-b border-stone/10 pb-2">
                                    <span>Points Earning</span>
                                    <span>Standard</span>
                                </div>
                                <div className="flex justify-between items-center text-sm border-b border-stone/10 pb-2">
                                    <span>Members Only Newsletter</span>
                                    <span>Included</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 rounded-3xl border-2 border-forest bg-forest/[0.03] relative overflow-hidden">
                            <div className="absolute top-4 right-4 bg-forest text-white text-[9px] font-bold px-2 py-1 rounded">MOST POPULAR</div>
                            <h4 className="font-serif text-xl mb-2 text-forest">Heritage Club</h4>
                            <p className="text-xs text-warm-gray mb-6">For our dedicated advocates of ancient rice</p>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center text-sm font-medium border-b border-stone/10 pb-2">
                                    <span>Welcome Reward</span>
                                    <span className="text-forest">500 Bonus Points</span>
                                </div>
                                <div className="flex justify-between items-center text-sm border-b border-stone/10 pb-2">
                                    <span>Harvest Access</span>
                                    <span>Early Access</span>
                                </div>
                                <div className="flex justify-between items-center text-sm border-b border-stone/10 pb-2">
                                    <span>Free Heritage Bag</span>
                                    <span>On 2nd Harvest</span>
                                </div>
                                <div className="flex justify-between items-center text-sm font-bold border-b border-stone/10 pb-2 text-forest">
                                    <span>Exclusive Lab Reports</span>
                                    <span>Full Access</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-forest text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="font-serif text-4xl mb-6">Ready to preserve history?</h2>
                    <p className="text-white/80 mb-10 text-lg">Join today and start earning rewards for every grain of heritage rice you share with your family.</p>
                    <Link to="/register" className="btn-primary-white px-12">
                        Get Started Now
                    </Link>
                </div>
            </section>
        </Layout>
    );
}
