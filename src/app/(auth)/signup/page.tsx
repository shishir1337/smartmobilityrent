"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Lock, Phone, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const updateField = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const supabase = createClient();
            const { error } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.name,
                        phone: formData.phone,
                    },
                    emailRedirectTo: `${window.location.origin}/auth/callback`,
                },
            });

            if (error) throw error;
            toast.success("Account created! Check your email to verify.");
            router.push("/login");
        } catch (error) {
            const err = error as Error;
            toast.error(err.message || "Failed to create account");
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleSignup = async () => {
        const supabase = createClient();
        await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });
    };

    return (
        <div className="flex-1 flex flex-col justify-center px-6 pb-10">
            {/* Logo */}
            <div className="text-center mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/30">
                    <span className="text-white font-bold text-2xl">A</span>
                </div>
                <h1 className="text-2xl font-bold text-surface-900">Create Account</h1>
                <p className="text-sm text-surface-500 mt-1">
                    Join Smart Mobility to start renting
                </p>
            </div>

            {/* Google Signup */}
            <button
                type="button"
                onClick={handleGoogleSignup}
                className="w-full flex items-center justify-center gap-3 py-3.5 rounded-xl border-2 border-surface-200 bg-white text-sm font-semibold text-surface-800 hover:bg-surface-50 hover:border-surface-300 transition-all"
            >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Continue with Google
            </button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-surface-200" />
                <span className="text-xs text-surface-400 font-medium">
                    or create with email
                </span>
                <div className="flex-1 h-px bg-surface-200" />
            </div>

            {/* Form */}
            <form onSubmit={handleSignup} className="space-y-4">
                <Input
                    label="Full Name"
                    placeholder="Enter your full name"
                    icon={<User className="w-4 h-4" />}
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    required
                />
                <Input
                    label="Email"
                    type="email"
                    placeholder="yourname@gmail.com"
                    icon={<Mail className="w-4 h-4" />}
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    required
                />
                <Input
                    label="Phone Number"
                    type="tel"
                    placeholder="+974 5XXX XXXX"
                    icon={<Phone className="w-4 h-4" />}
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    required
                />
                <Input
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a password"
                    icon={<Lock className="w-4 h-4" />}
                    iconRight={
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="min-h-0"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    }
                    value={formData.password}
                    onChange={(e) => updateField("password", e.target.value)}
                    helperText="Must be at least 8 characters"
                    required
                />

                {/* Terms */}
                <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={acceptTerms}
                        onChange={(e) => setAcceptTerms(e.target.checked)}
                        className="w-4 h-4 mt-0.5 rounded border-surface-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-surface-600">
                        I agree to the{" "}
                        <span className="text-primary-600 font-semibold">Terms of Service</span>{" "}
                        and{" "}
                        <span className="text-primary-600 font-semibold">Privacy Policy</span>
                    </span>
                </label>

                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={loading}
                    disabled={!acceptTerms}
                >
                    Create Account
                </Button>
            </form>

            {/* Sign in link */}
            <p className="text-center text-sm text-surface-500 mt-6">
                Already have an account?{" "}
                <Link
                    href="/login"
                    className="font-semibold text-primary-600 hover:text-primary-700"
                >
                    Sign In
                </Link>
            </p>
        </div>
    );
}
