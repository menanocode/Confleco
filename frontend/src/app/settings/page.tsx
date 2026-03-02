"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Settings, User, Bell, Shield, Save } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function SettingsPage() {
    const { t } = useLanguage();

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-in fade-in zoom-in duration-500 max-w-4xl mx-auto">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
                        <Settings className="w-8 h-8 text-gray-400" />
                        {t.settings.title}
                    </h1>
                    <p className="text-gray-400 mt-2">
                        {t.settings.subtitle}
                    </p>
                </div>

                <div className="glass rounded-2xl border border-white/5 overflow-hidden">
                    <div className="flex border-b border-white/5">
                        <button className="px-6 py-4 text-sm font-medium text-blue-400 border-b-2 border-blue-400 flex items-center gap-2">
                            <User className="w-4 h-4" /> Account
                        </button>
                        <button className="px-6 py-4 text-sm font-medium text-gray-400 hover:text-gray-300 transition-colors flex items-center gap-2">
                            <Bell className="w-4 h-4" /> Notifications
                        </button>
                        <button className="px-6 py-4 text-sm font-medium text-gray-400 hover:text-gray-300 transition-colors flex items-center gap-2">
                            <Shield className="w-4 h-4" /> Security
                        </button>
                    </div>

                    <div className="p-8 space-y-6 bg-[#151824]/50">
                        <div className="grid grid-cols-1 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Display Name</label>
                                <input
                                    type="text"
                                    defaultValue="Analyst Workspace"
                                    className="w-full bg-[#11131e] border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    defaultValue="user@confleco.analytics"
                                    disabled
                                    className="w-full bg-[#11131e]/50 border border-white/5 rounded-lg px-4 py-2.5 text-gray-500 cursor-not-allowed"
                                />
                            </div>
                        </div>

                        <div className="pt-6 border-t border-white/5 flex justify-end">
                            <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors shadow-lg shadow-blue-500/20">
                                <Save className="w-4 h-4" />
                                {t.settings.save}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
