import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Toaster } from 'react-hot-toast';

interface LayoutProps {
    children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen flex flex-col bg-cream font-sans text-charcoal">
            <Navbar />
            <main className="flex-grow pt-28">
                {children}
            </main>
            <Footer />
            <Toaster
                position="bottom-right"
                toastOptions={{
                    duration: 2500,
                    style: {
                        background: '#1E1E1E',
                        color: '#FAF8F3',
                        borderRadius: '4px',
                        fontSize: '14px',
                        fontFamily: 'Inter, sans-serif',
                    },
                    success: {
                        iconTheme: {
                            primary: '#2D5A3D',
                            secondary: '#FAF8F3',
                        },
                    },
                }}
            />
        </div>
    );
}
