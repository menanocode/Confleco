"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Globe, MapPin, Target } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function MatrixView() {
    const { t } = useLanguage();

    const regions = [
        { name: "Middle East", risk: "High", commodity: "Oil/Gas", impact: "Price Spikes", color: "text-red-400", bg: "bg-red-500/10", border: "border-red-500/30" },
        { name: "Eastern Europe", risk: "Critical", commodity: "Wheat/Grain", impact: "Supply Chain", color: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/30" },
        { name: "South China Sea", risk: "Medium", commodity: "Tech/Metals", impact: "Trade Route", color: "text-yellow-400", bg: "bg-yellow-500/10", border: "border-yellow-500/30" }
    ];

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-in fade-in zoom-in duration-500">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
                        <Globe className="w-8 h-8 text-emerald-400" />
                        {t.sidebar.matrix}
                    </h1>
                    <p className="text-gray-400 mt-2">
                        {t.dashboard.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {regions.map((region) => (
                        <div key={region.name} className={`glass p-6 rounded-2xl border ${region.border} relative overflow-hidden group hover:scale-[1.02] transition-transform`}>
                            <div className="flex justify-between items-start mb-6">
                                <div className={`p-3 rounded-lg ${region.bg}`}>
                                    <MapPin className={`w-6 h-6 ${region.color}`} />
                                </div>
                                <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${region.bg} ${region.color}`}>
                                    {region.risk} Risk
                                </span>
                            </div>

                            <h2 className="text-xl font-bold text-white mb-2">{region.name}</h2>
                            <div className="space-y-3 mt-4">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-400">Primary Commodity</span>
                                    <span className="text-gray-200 font-medium">{region.commodity}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-400">Global Impact</span>
                                    <span className="text-gray-200 font-medium">{region.impact}</span>
                                </div>
                            </div>

                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Target className="w-32 h-32" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}
