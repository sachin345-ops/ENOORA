import { Layout } from '@/components/layout/Layout';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Mail, Lock, User, Phone, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '@/services/api';
import { useAuthStore } from '@/store/authStore';

const registerSchema = z.object({
    fullName: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Valid phone number required'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterFormValues) => {
        setIsLoading(true);
        try {
            const response = await api.post('/auth/register', data);
            const { id, token, fullName, email, role } = response.data;

            localStorage.setItem('token', token);
            login({ id, fullName, email, role, token });

            toast.success(`Welcome to the Heritage Club, ${fullName}!`);
            navigate('/shop');
        } catch (error: any) {
            console.error('Registration failed', error);
            toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Layout>
            <div className="min-h-[90vh] flex items-center justify-center px-4 py-16 bg-parchment/30">
                <div className="w-full max-w-lg">
                    <div className="bg-white rounded-2xl shadow-xl shadow-stone/20 border border-stone/30 overflow-hidden">
                        <div className="p-8 md:p-12">
                            <div className="text-center mb-10">
                                <span className="inline-flex items-center gap-1.5 bg-forest/10 text-forest text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                                    <Sparkles className="w-3 h-3" /> Exclusive Membership
                                </span>
                                <h1 className="font-serif text-3xl md:text-4xl text-charcoal mb-3">Join the Heritage Club</h1>
                                <p className="text-warm-gray text-sm max-w-xs mx-auto">Access member-only harvests, earn heritage points, and celebrate traditional farming.</p>
                            </div>

                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-2">Full Name</label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                                            <input
                                                {...form.register('fullName')}
                                                type="text"
                                                placeholder="Aman Singh"
                                                className="input-field pl-10"
                                            />
                                        </div>
                                        {form.formState.errors.fullName && (
                                            <p className="text-red-500 text-xs mt-1">{form.formState.errors.fullName.message}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-2">Phone Number</label>
                                        <div className="relative">
                                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                                            <input
                                                {...form.register('phone')}
                                                type="tel"
                                                placeholder="+91 98765 43210"
                                                className="input-field pl-10"
                                            />
                                        </div>
                                        {form.formState.errors.phone && (
                                            <p className="text-red-500 text-xs mt-1">{form.formState.errors.phone.message}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-2">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                                        <input
                                            {...form.register('email')}
                                            type="email"
                                            placeholder="you@example.com"
                                            className="input-field pl-10"
                                        />
                                    </div>
                                    {form.formState.errors.email && (
                                        <p className="text-red-500 text-xs mt-1">{form.formState.errors.email.message}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-2">Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                                        <input
                                            {...form.register('password')}
                                            type="password"
                                            placeholder="••••••••"
                                            className="input-field pl-10"
                                        />
                                    </div>
                                    {form.formState.errors.password && (
                                        <p className="text-red-500 text-xs mt-1">{form.formState.errors.password.message}</p>
                                    )}
                                </div>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="btn-primary w-full py-4 flex items-center justify-center gap-2 group transition-all"
                                    >
                                        {isLoading ? (
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                        ) : (
                                            <>
                                                Create Heritage Account
                                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </div>

                                <p className="text-[11px] text-warm-gray text-center leading-relaxed">
                                    By joining, you agree to our Terms of Service and Privacy Policy. <br className="hidden sm:block" />
                                    You will receive occasional member-only emails from our farm.
                                </p>
                            </form>
                        </div>

                        <div className="bg-stone/10 p-6 text-center border-t border-stone/20">
                            <p className="text-sm text-warm-gray">
                                Already a member?{' '}
                                <Link to="/login" className="text-forest font-semibold hover:underline">
                                    Sign In Here
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
