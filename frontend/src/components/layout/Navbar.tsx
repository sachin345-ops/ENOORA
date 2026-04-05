import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X, Shield, User as UserIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const itemCount = useCartStore((state) => state.itemCount);
    const { isAuthenticated, user } = useAuthStore();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Announcement Bar */}
            <div className="bg-forest text-white text-center text-xs py-2 font-sans tracking-wide fixed top-0 w-full z-[60]">
                <span className="opacity-90">🌾 Free shipping on orders above ₹999 &nbsp;•&nbsp; Ancient Heritage Rice, Farm to Table</span>
            </div>

            {/* Main Navbar */}
            <nav className={`fixed top-8 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-lg shadow-elegant' : 'bg-cream/90 backdrop-blur-md'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16 md:h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-charcoal text-white p-1.5 rounded-lg group-hover:bg-forest transition-colors duration-300">
                                <Shield className="h-5 w-5" />
                            </div>
                            <span className="font-serif text-xl md:text-2xl text-charcoal tracking-[0.1em] font-semibold">
                                ENORA
                            </span>
                        </Link>

                        <div className="hidden md:flex items-center space-x-10">
                            <Link to="/" className="text-charcoal/80 hover:text-forest transition-colors font-sans text-[13px] tracking-[0.12em] uppercase font-medium">Home</Link>
                            <Link to="/shop" className="text-charcoal/80 hover:text-forest transition-colors font-sans text-[13px] tracking-[0.12em] uppercase font-medium">Shop</Link>
                            {/* <Link to="/club" className="text-charcoal/80 hover:text-forest transition-colors font-sans text-[13px] tracking-[0.12em] uppercase font-medium">Heritage Club</Link> */}
                            {/* <Link to="/story" className="text-charcoal/80 hover:text-forest transition-colors font-sans text-[13px] tracking-[0.12em] uppercase font-medium">Our Story</Link> */}
                            <Link to="/track" className="text-charcoal/80 hover:text-forest transition-colors font-sans text-[13px] tracking-[0.12em] uppercase font-medium">Track Order</Link>
                        </div>

                        {/* Right side */}
                        <div className="flex items-center gap-4">
                            {isAuthenticated ? (
                                <div className="flex items-center gap-2">
                                    {user?.role === 'ADMIN' && (
                                        <Link to="/admin" className="text-forest hover:text-forest-dark transition-colors p-2" title="Admin Dashboard">
                                            <Shield className="h-5 w-5" />
                                        </Link>
                                    )}
                                    <Link to="/account" className="text-charcoal hover:text-forest transition-colors p-2 flex items-center gap-2">
                                        <UserIcon className="h-5 w-5" />
                                        <span className="hidden lg:inline text-xs font-semibold uppercase tracking-wider">{user?.fullName.split(' ')[0]}</span>
                                    </Link>
                                </div>
                            ) : (
                                <Link to="/login" className="hidden sm:block text-charcoal/80 hover:text-forest transition-colors font-sans text-[10px] tracking-[0.12em] uppercase font-bold border-2 border-stone pb-1 pt-1.5 px-3 rounded-full hover:border-forest">Sign In</Link>
                            )}

                            <Link to="/cart" className="relative text-charcoal hover:text-forest transition-colors p-2">
                                <ShoppingBag className="h-5 w-5" />
                                {itemCount() > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 bg-forest text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold animate-scale-in">
                                        {itemCount()}
                                    </span>
                                )}
                            </Link>

                            {/* Mobile menu toggle */}
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="md:hidden text-charcoal hover:text-forest transition-colors p-1"
                            >
                                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden bg-white border-t border-stone/30 animate-slide-down">
                        <div className="px-6 py-6 space-y-4">
                            <Link onClick={() => setIsOpen(false)} to="/" className="block text-charcoal hover:text-forest transition-colors font-sans text-sm tracking-[0.12em] uppercase font-medium py-2">Home</Link>
                            <Link onClick={() => setIsOpen(false)} to="/shop" className="block text-charcoal hover:text-forest transition-colors font-sans text-sm tracking-[0.12em] uppercase font-medium py-2">Shop</Link>
                            {/* <Link onClick={() => setIsOpen(false)} to="/club" className="block text-charcoal hover:text-forest transition-colors font-sans text-sm tracking-[0.12em] uppercase font-medium py-2">Heritage Club</Link> */}
                            {/* <Link onClick={() => setIsOpen(false)} to="/story" className="block text-charcoal hover:text-forest transition-colors font-sans text-sm tracking-[0.12em] uppercase font-medium py-2">Our Story</Link> */}
                            <Link onClick={() => setIsOpen(false)} to="/track" className="block text-charcoal hover:text-forest transition-colors font-sans text-sm tracking-[0.12em] uppercase font-medium py-2">Track Order</Link>
                            <hr className="border-stone/20" />
                            {isAuthenticated ? (
                                <Link onClick={() => setIsOpen(false)} to="/account" className="block text-charcoal hover:text-forest transition-colors font-sans text-sm tracking-[0.12em] uppercase font-medium py-2">My Account</Link>
                            ) : (
                                <Link onClick={() => setIsOpen(false)} to="/login" className="block text-charcoal hover:text-forest transition-colors font-sans text-sm tracking-[0.12em] uppercase font-medium py-2">Sign In</Link>
                            )}
                            <Link onClick={() => setIsOpen(false)} to="/cart" className="block text-charcoal hover:text-forest transition-colors font-sans text-sm tracking-[0.12em] uppercase font-medium py-2">
                                Cart ({itemCount()})
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
}
