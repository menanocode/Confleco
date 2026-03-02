"use client";

import { useState, useEffect } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Activity, Search, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function BiasAnalysis() {
    const { t, language } = useLanguage();
    const [comparisons, setComparisons] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    const fetchBiasData = async () => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:8000/api/data/bias?query=${encodeURIComponent(searchQuery)}&lang=${language}`);
            if (res.ok) {
                const data = await res.json();
                setComparisons(data.comparisons);
            }
        } catch (error) {
            console.error("Failed to fetch bias data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBiasData();
    }, [language]);

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-in fade-in zoom-in duration-500">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
                        <Activity className="w-8 h-8 text-purple-400" />
                        {t.bias.title}
                    </h1>
                    <p className="text-gray-400 mt-2">
                        {t.bias.subtitle}
                    </p>
                </div>

                {/* Search & Filter */}
                <div className="glass p-4 rounded-xl flex items-center gap-4">
                    <div className="relative flex-1">
                        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                            type="text"
                            placeholder={t.bias.searchPlaceholder}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && fetchBiasData()}
                            className="w-full bg-[#11131e] border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>
                    <button onClick={fetchBiasData} className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-lg text-sm transition-colors shadow-lg shadow-purple-500/20 whitespace-nowrap">
                        {t.bias.analyzeBtn}
                    </button>
                </div>

                {/* Comparison Cards */}
                <div className="space-y-6">
                    {loading ? (
                        <div className="flex justify-center p-12">
                            <Activity className="w-8 h-8 text-purple-400 animate-spin" />
                        </div>
                    ) : comparisons.map((item) => (
                        <div key={item.id} className="glass rounded-xl border border-white/10 overflow-hidden">
                            <div className="bg-[#151824] px-6 py-4 border-b border-white/5 flex justify-between items-center">
                                <h2 className="text-lg font-bold text-white uppercase tracking-wider">{item.event}</h2>
                            </div>

                            <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">

                                {/* Western Media */}
                                <div className="p-6 bg-gradient-to-br from-blue-900/10 to-transparent">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-xs font-bold tracking-widest text-blue-400 uppercase bg-blue-400/10 px-3 py-1 rounded-full border border-blue-400/20">{t.bias.westernMedia}</span>
                                        <span className="text-xs text-gray-400">{t.bias.biasProbability} <strong className="text-orange-400">{Math.round(item.westernMedia.biasScore * 100)}%</strong></span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-200 mb-2 leading-tight">"{item.westernMedia.headline}"</h3>
                                    <p className="text-sm text-gray-400 italic mb-4">"{item.westernMedia.snippet}"</p>
                                    <div className="flex items-center text-xs font-medium text-gray-500">
                                        <AlertTriangle className="w-4 h-4 text-red-400 mr-2" />
                                        {t.bias.detectedSentiment} <span className="ml-1 text-red-400">{item.westernMedia.sentiment}</span>
                                    </div>
                                </div>

                                {/* Eastern Media */}
                                <div className="p-6 bg-gradient-to-br from-red-900/10 to-transparent">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-xs font-bold tracking-widest text-red-400 uppercase bg-red-400/10 px-3 py-1 rounded-full border border-red-400/20">{t.bias.easternMedia}</span>
                                        <span className="text-xs text-gray-400">{t.bias.biasProbability} <strong className="text-orange-400">{Math.round(item.easternMedia.biasScore * 100)}%</strong></span>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-200 mb-2 leading-tight">"{item.easternMedia.headline}"</h3>
                                    <p className="text-sm text-gray-400 italic mb-4">"{item.easternMedia.snippet}"</p>
                                    <div className="flex items-center text-xs font-medium text-gray-500">
                                        <CheckCircle2 className="w-4 h-4 text-green-400 mr-2" />
                                        {t.bias.detectedSentiment} <span className="ml-1 text-green-400">{item.easternMedia.sentiment}</span>
                                    </div>
                                </div>

                            </div>

                            {/* AI Objective Conclusion */}
                            <div className="px-6 py-4 bg-purple-900/10 border-t border-purple-500/20 flex gap-3 items-start">
                                <Activity className="w-5 h-5 text-purple-400 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-bold text-purple-300 uppercase tracking-widest mb-1">{t.bias.aiObjective}</h4>
                                    <p className="text-sm text-gray-300 leading-relaxed">{item.aiAnalysis}</p>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </DashboardLayout>
    );
}
