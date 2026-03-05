import { Layout } from '@/components/layout/Layout';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { Lock, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '@/services/api';

const resetSchema = z.object({
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(6, 'Password must be at least 6 characters'),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

type ResetFormValues = z.infer<typeof resetSchema>;

export default function ResetPasswordPage() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const form = useForm<ResetFormValues>({
        resolver: zodResolver(resetSchema),
    });

    const onSubmit = async (data: ResetFormValues) => {
        if (!token) {
            toast.error('Invalid or missing reset token.');
            return;
        }

        setIsLoading(true);
        try {
            await api.post(`/users/reset-password`, {
                token: token,
                newPassword: data.password
            });
            setIsSuccess(true);
            toast.success('Password reset successfully!');
            setTimeout(() => navigate('/login'), 3000);
        } catch (error: any) {
            console.error('Reset failed', error);
            toast.error(error.response?.data?.message || 'Failed to reset password. Token may be expired.');
        } finally {
            setIsLoading(false);
        }
    };

    if (!token) {
        return (
            <Layout>
                <div className="min-h-[60vh] flex items-center justify-center px-4">
                    <div className="text-center">
                        <h1 className="font-serif text-3xl text-charcoal mb-4">Invalid Link</h1>
                        <p className="text-warm-gray mb-6">The password reset link is invalid or has expired.</p>
                        <button onClick={() => navigate('/forgot-password')} className="btn-primary">
                            Request New Link
                        </button>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-parchment/30">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-2xl shadow-xl shadow-stone/20 border border-stone/30 overflow-hidden">
                        <div className="p-8 md:p-10">
                            {isSuccess ? (
                                <div className="text-center animate-fade-in">
                                    <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle2 className="w-8 h-8 text-forest" />
                                    </div>
                                    <h1 className="font-serif text-3xl text-charcoal mb-4">Password Reset</h1>
                                    <p className="text-warm-gray mb-8">
                                        Your password has been changed successfully. You will be redirected to the login page in a few seconds.
                                    </p>
                                    <button
                                        onClick={() => navigate('/login')}
                                        className="btn-primary w-full py-3.5"
                                    >
                                        Back to Login
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="text-center mb-10">
                                        <h1 className="font-serif text-3xl text-charcoal mb-2">New Password</h1>
                                        <p className="text-warm-gray text-sm">Please enter a new password for your account</p>
                                    </div>

                                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                        <div>
                                            <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-2">New Password</label>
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

                                        <div>
                                            <label className="block text-xs font-semibold text-charcoal/70 uppercase tracking-wider mb-2">Confirm Password</label>
                                            <div className="relative">
                                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-gray" />
                                                <input
                                                    {...form.register('confirmPassword')}
                                                    type="password"
                                                    placeholder="••••••••"
                                                    className="input-field pl-10"
                                                />
                                            </div>
                                            {form.formState.errors.confirmPassword && (
                                                <p className="text-red-500 text-xs mt-1">{form.formState.errors.confirmPassword.message}</p>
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
                                                    Reset Password
                                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                                </>
                                            )}
                                        </button>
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
