import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

export function Footer() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setEmail('');
            setTimeout(() => setSubscribed(false), 3000);
        }
    };

    return (
        <footer className="bg-charcoal text-cream/90">
            {/* Newsletter Section */}
            <div className="border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="text-center max-w-xl mx-auto">
                        <h3 className="font-serif text-2xl md:text-3xl text-white mb-3">Join the ENORA Circle</h3>
                        <p className="text-cream/50 text-sm mb-6">Receive early access to rare harvests, upcoming releases, and stories from the fields.</p>
                        <form onSubmit={handleSubscribe} className="flex gap-0">
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Your email address"
                                className="flex-1 bg-white/10 border border-white/20 px-5 py-3 text-sm text-white placeholder:text-cream/40 focus:outline-none focus:border-gold/60 transition-colors"
                            />
                            <button type="submit" className="bg-forest text-white px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-forest-light transition-colors whitespace-nowrap">
                                {subscribed ? '✓ Joined!' : 'Subscribe'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Footer Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="bg-cream text-charcoal p-1 rounded-md">
                                <Shield className="w-4 h-4" />
                            </div>
                            <span className="font-serif text-xl text-white tracking-[0.1em] font-semibold">ENORA</span>
                        </div>
                        <p className="text-cream/50 text-sm leading-relaxed mb-6">
                            Heritage wellness food brand dedicated to protecting rare grains and bringing them to the modern table with integrity.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://www.instagram.com/enorafarms/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-cream/60 hover:bg-forest hover:text-white transition-all text-sm">In</a>
                            <a href="https://www.facebook.com/enorafarms" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-cream/60 hover:bg-forest hover:text-white transition-all text-sm">Fb</a>
                            <a href="https://wa.me/919794954020" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-cream/60 hover:bg-forest hover:text-white transition-all text-sm">Wa</a>
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="font-sans text-xs font-bold tracking-[0.2em] uppercase mb-6 text-gold">Shop</h4>
                        <ul className="space-y-3">
                            <li><Link to="/shop" className="text-cream/50 hover:text-white transition-colors text-sm">All Products</Link></li>
                            <li><Link to="/shop" className="text-cream/50 hover:text-white transition-colors text-sm">Kala Namak Rice</Link></li>
                            {/* <li><Link to="/story" className="text-cream/50 hover:text-white transition-colors text-sm">Our Story</Link></li> */}
                            <li><Link to="/cart" className="text-cream/50 hover:text-white transition-colors text-sm">Cart</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-sans text-xs font-bold tracking-[0.2em] uppercase mb-6 text-gold">Support</h4>
                        <ul className="space-y-3">
                            <li><span className="text-cream/50 text-sm">Shipping Policy</span></li>
                            <li><span className="text-cream/50 text-sm">Refund Policy</span></li>
                            <li><span className="text-cream/50 text-sm">FAQ</span></li>
                            <li><a href="https://www.prdf-agri.com" target="_blank" rel="noopener noreferrer" className="text-cream/50 hover:text-white transition-colors text-sm">Research (PRDF)</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-sans text-xs font-bold tracking-[0.2em] uppercase mb-6 text-gold">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 text-cream/40 mt-0.5 flex-shrink-0" />
                                <span className="text-cream/50 text-sm">Jungle Tulsi Ram, Bichihiya, Gorakhpur, UP – 273008</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-4 h-4 text-cream/40 flex-shrink-0" />
                                <a href="mailto:info@enorafarms.com" className="text-cream/50 hover:text-white transition-colors text-sm">info@enorafarms.com</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-4 h-4 text-cream/40 flex-shrink-0" />
                                <a href="tel:+919794954020" className="text-cream/50 hover:text-white transition-colors text-sm">+91 979 4954 020</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-cream/30 text-xs text-center md:text-left">
                        © {new Date().getFullYear()} ENORA Farms. Preserving heritage grains for modern living.
                    </p>
                    <p className="text-cream/30 text-xs text-center md:text-right">
                        FSSAI License Application In Progress
                    </p>
                </div>
            </div>
        </footer>
    );
}
