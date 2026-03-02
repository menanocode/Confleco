"use client";

import Link from "next/link";
import { Activity, Globe, LayoutDashboard, FileText, Settings, LogOut, Languages } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Sidebar() {
    const { t, language, setLanguage } = useLanguage();

    const navItems = [
        { name: t.sidebar.dashboard, href: "/", icon: LayoutDashboard },
        { name: t.sidebar.matrix, href: "/matrix", icon: Globe },
        { name: t.sidebar.biasAnalysis, href: "/bias", icon: Activity },
        { name: t.sidebar.reports, href: "/reports", icon: FileText },
    ];

    return (
        <aside className="w-64 flex flex-col justify-between hidden md:flex h-full bg-[#11131e] border-r border-[#2a2d3e]">
            <div>
                <div className="h-16 flex items-center px-6 border-b border-[#2a2d3e]">
                    <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                        Confleco
                    </h1>
                </div>
                <nav className="p-4 space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-gray-300 hover:text-white hover:bg-[#2a2d3e] transition-colors"
                        >
                            <item.icon className="w-5 h-5 text-gray-400" />
                            {item.name}
                        </Link>
                    ))}
                </nav>
            </div>

            <div className="p-4 border-t border-[#2a2d3e]">
                <button
                    onClick={() => setLanguage(language === 'en' ? 'id' : 'en')}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-blue-400 hover:text-blue-300 hover:bg-blue-900/20 transition-colors mb-2"
                >
                    <Languages className="w-5 h-5" />
                    {language === 'en' ? 'Bahasa Indonesia' : 'English'}
                </button>
                <Link
                    href="/settings"
                    className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-gray-300 hover:text-white hover:bg-[#2a2d3e] transition-colors"
                >
                    <Settings className="w-5 h-5 text-gray-400" />
                    {t.sidebar.settings}
                </Link>
                <button
                    onClick={async () => {
                        await authClient.signOut({
                            fetchOptions: {
                                onSuccess: () => {
                                    window.location.href = "/login";
                                },
                            },
                        });
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 mt-1 text-sm font-medium rounded-md text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    {t.sidebar.signOut}
                </button>
            </div>
        </aside>
    );
}
