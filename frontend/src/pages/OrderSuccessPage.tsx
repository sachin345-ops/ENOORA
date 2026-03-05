import { Layout } from '@/components/layout/Layout';
import { CheckCircle, ArrowRight, Package } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';

export default function OrderSuccessPage() {
    const { id } = useParams();

    return (
        <Layout>
            <div className="flex flex-col items-center justify-center min-h-[65vh] text-center px-4">
                <div className="w-20 h-20 rounded-full bg-forest/10 flex items-center justify-center mb-6 animate-scale-in">
                    <CheckCircle className="w-10 h-10 text-forest" />
                </div>

                <h1 className="font-serif text-3xl md:text-4xl mb-3 text-charcoal">Order Confirmed!</h1>
                <p className="text-charcoal/70 mb-2 max-w-md">
                    Thank you for choosing heritage grains. Your order has been placed successfully.
                </p>

                <div className="flex items-center gap-2 bg-parchment px-5 py-2.5 rounded-lg mb-8 mt-2">
                    <Package className="w-4 h-4 text-forest" />
                    <span className="font-mono text-sm text-charcoal">Order ID: {id}</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
                        Continue Shopping <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                        href={`https://wa.me/919794954020?text=Hi! I just placed order ${id}. Can you confirm?`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex items-center gap-2"
                    >
                        💬 Contact Us on WhatsApp
                    </a>
                </div>
            </div>
        </Layout>
    );
}
