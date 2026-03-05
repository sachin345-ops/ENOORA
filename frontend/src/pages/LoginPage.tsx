import { Layout } from '@/components/layout/Layout';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '@/services/api';
import { useAuthStore } from '@/store/authStore';

const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const navigate = useNavigate();
    const login = useAuthStore((state) => state.login);
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormValues) => {
        setIsLoading(true);
        try {
            const response = await api.post('/auth/authenticate', data);
            const { id, token, fullName, email, role } = response.data;

            localStorage.setItem('token', token);
            login({ id, fullName, email, role, token });

            toast.success(`Welcome back, ${fullName}!`);
            navigate('/shop');
        } catch (error: any) {
            console.error('Login failed', error);
            toast.error(error.response?.data?.message || 'Invalid email or password');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Layout>
            <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-parchment/30">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-2xl shadow-xl shadow-stone/20 border border-stone/30 overflow-hidden">
                        <div className="p-8 md:p-10">
                            <div className="text-center mb-10">
                                <h1 className="font-serif text-3xl text-charcoal mb-2">Welcome Back</h1>
                                <p className="text-warm-gray text-sm">Sign in to your ENORA Heritage account</p>
                            </div>

                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider">Password</label>
                                        <Link to="/forgot-password" className="text-forest text-xs font-medium hover:underline">
                                            Forgot password?
                                        </Link>
                                    </div>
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

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 group transition-all"
                                >
                                    {isLoading ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>
                                            Sign In
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>

                        <div className="bg-stone/10 p-6 text-center border-t border-stone/20">
                            <p className="text-sm text-warm-gray">
                                Don't have an account?{' '}
                                <Link to="/register" className="text-forest font-semibold hover:underline">
                                    Join the Heritage Club
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
