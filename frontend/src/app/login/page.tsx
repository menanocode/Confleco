"use client";

import { useState } from "react";
import { signIn, signUp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Lock, Mail, User } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function LoginPage() {
    const { t } = useLanguage();
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            if (isLogin) {
                await signIn.email({
                    email,
                    password,
                }, {
                    onSuccess: () => {
                        router.push("/");
                    },
                    onError: (ctx) => {
                        setError(ctx.error.message || "Login failed");
                        setLoading(false);
                    }
                });
            } else {
                await signUp.email({
                    email,
                    password,
                    name,
                }, {
                    onSuccess: () => {
                        router.push("/");
                    },
                    onError: (ctx) => {
                        setError(ctx.error.message || "Signup failed");
                        setLoading(false);
                    }
                });
            }
        } catch (err: any) {
            setError("An unexpected error occurred.");
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f111a] flex flex-col justify-center items-center p-4">
            <div className="w-full max-w-md p-8 glass rounded-2xl border border-white/5 shadow-2xl animate-in slide-in-from-bottom-5 fade-in duration-500">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mb-2">
                        {t.login.title}
                    </h1>
                    <p className="text-sm text-gray-400">
                        {isLogin ? t.login.subtitleSignIn : t.login.subtitleSignUp}
                    </p>
                </div>

                {error && (
                    <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">

                    {!isLogin && (
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">{t.login.fullName}</label>
                            <div className="relative">
                                <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-[#151824] border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow"
                                    placeholder="John Doe"
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">{t.login.email}</label>
                        <div className="relative">
                            <Mail className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-[#151824] border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow"
                                placeholder="you@company.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">{t.login.password}</label>
                        <div className="relative">
                            <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#151824] border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-shadow"
                                placeholder="••••••••"
                                minLength={8}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-2.5 px-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium rounded-lg shadow-lg shadow-purple-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-6"
                    >
                        {loading ? t.login.processing : (isLogin ? t.login.signInBtn : t.login.signUpBtn)}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm">
                    <span className="text-gray-400">
                        {isLogin ? t.login.noAccount : t.login.haveAccount}
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setError("");
                        }}
                        className="ml-2 text-purple-400 hover:text-purple-300 font-medium transition-colors"
                    >
                        {isLogin ? t.login.signUpLink : t.login.signInLink}
                    </button>
                </div>
            </div>
        </div>
    );
}
