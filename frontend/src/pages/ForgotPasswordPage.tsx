import { Layout } from '@/components/layout/Layout';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Mail, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '@/services/api';

const forgotPasswordSchema = z.object({
    email: z.string().email('Invalid email address'),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<ForgotPasswordFormValues>({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = async (data: ForgotPasswordFormValues) => {
        setIsLoading(true);
        try {
            await api.post('/users/forgot-password', null, {
                params: { email: data.email }
            });
            setIsSubmitted(true);
            toast.success('Reset link sent successfully');
        } catch (error: any) {
            console.error('Forgot password failed', error);
            // We still show success for security to prevent email enumeration
            setIsSubmitted(true);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Layout>
            <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 bg-parchment/30">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-2xl shadow-xl shadow-stone/20 border border-stone/30 overflow-hidden">
                        <div className="p-8 md:p-10">
                            {isSubmitted ? (
                                <div className="text-center py-4">
                                    <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle2 className="w-8 h-8 text-forest" />
                                    </div>
                                    <h1 className="font-serif text-2xl text-charcoal mb-3">Check Your Email</h1>
                                    <p className="text-warm-gray text-sm leading-relaxed mb-8">
                                        If an account exists for <span className="text-charcoal font-semibold">{form.getValues('email')}</span>,
                                        we've sent instructions to reset your password.
                                    </p>
                                    <Link
                                        to="/login"
                                        className="inline-flex items-center gap-2 text-forest font-semibold hover:underline"
                                    >
                                        <ArrowLeft className="w-4 h-4" />
                                        Back to Sign In
                                    </Link>
                                </div>
                            ) : (
                                <>
                                    <div className="text-center mb-8">
                                        <h1 className="font-serif text-3xl text-charcoal mb-2">Reset Password</h1>
                                        <p className="text-warm-gray text-sm">Enter your email and we'll send a reset link</p>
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

                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 transition-all"
                                        >
                                            {isLoading ? (
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                            ) : (
                                                'Send Reset Link'
                                            )}
                                        </button>

                                        <div className="text-center">
                                            <Link
                                                to="/login"
                                                className="inline-flex items-center gap-2 text-warm-gray text-sm hover:text-forest transition-colors"
                                            >
                                                <ArrowLeft className="w-4 h-4" />
                                                Return to Sign In
                                            </Link>
                                        </div>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
