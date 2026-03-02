"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { ArrowUpRight, ArrowRight, ShieldAlert, BarChart3, TrendingUp, Filter, Loader2, Download } from "lucide-react";
import { exportToCSV } from "@/lib/export";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Home() {
  const { t, language } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [documents, setDocuments] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("Ukraine OR Middle East");

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const docRes = await fetch(`http://localhost:8000/api/data/documents?query=${encodeURIComponent(searchQuery)}&lang=${language}`);
        const statRes = await fetch("http://localhost:8000/api/data/dashboard");

        if (docRes.ok) {
          const d = await docRes.json();
          setDocuments(d.documents);
        }
        if (statRes.ok) {
          const s = await statRes.json();
          setStats(s);
        }
      } catch (error) {
        console.error("Failed to fetch data", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [searchQuery, language]);

  const handleExport = () => {
    if (documents.length > 0) {
      exportToCSV("confleco_data_export.csv", documents);
    }
  };

  const commodities = [
    { name: "Oil", status: stats?.impacts?.Oil?.trend === "up" ? t.dashboard.priceUp : t.dashboard.stable, index: `+${((stats?.impacts?.Oil?.local_price_index || 1) * 100 - 100).toFixed(1)}%`, color: "text-red-400", bg: "bg-red-400/10", border: "border-red-500/30" },
    { name: "Wheat", status: stats?.impacts?.Wheat?.trend === "up" ? t.dashboard.supplyThreatened : t.dashboard.stable, index: `+${((stats?.impacts?.Wheat?.local_price_index || 1) * 100 - 100).toFixed(1)}%`, color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-500/30" },
    { name: "Natural Gas", status: stats?.impacts?.Gas?.trend === "up" ? t.dashboard.priceUp : t.dashboard.stable, index: `+${((stats?.impacts?.Gas?.local_price_index || 1) * 100 - 100).toFixed(1)}%`, color: "text-green-400", bg: "bg-green-400/10", border: "border-green-500/30" },
    { name: "Gold", status: stats?.impacts?.Gold?.trend === "up" ? t.dashboard.priceUp : t.dashboard.stable, index: `+${((stats?.impacts?.Gold?.local_price_index || 1) * 100 - 100).toFixed(1)}%`, color: "text-green-400", bg: "bg-green-400/10", border: "border-green-500/30" },
  ];
  return (
    <DashboardLayout>
      <div className="space-y-6 animate-in fade-in zoom-in duration-500">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">{t.dashboard.title}</h1>
          <p className="text-gray-400 mt-2">{t.dashboard.subtitle}</p>
        </div>

        {/* Commodity Overviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {commodities.map((item) => (
            <div key={item.name} className={`p-5 rounded-2xl glass border ${item.border} hover:scale-[1.02] transition-transform cursor-pointer`}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-400">{item.name}</p>
                  <h3 className="text-2xl font-bold text-white mt-1">{item.index}</h3>
                </div>
                <div className={`p-2 rounded-lg ${item.bg}`}>
                  <TrendingUp className={`w-5 h-5 ${item.color}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <ShieldAlert className={`w-4 h-4 mr-1 ${item.color}`} />
                <span className={item.color}>{item.status}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Data Table section */}
        <div className="glass rounded-xl border border-white/5 overflow-hidden">
          <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#151824]">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              {t.dashboard.analyzedDocs}
            </h2>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder={t.dashboard.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#11131e] border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 bg-purple-500/20 hover:bg-purple-500/40 text-purple-300 rounded-md transition-colors text-sm font-medium border border-purple-500/30">
                <Download className="w-4 h-4" />
                {t.dashboard.exportBtn}
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[#11131e] text-gray-400 text-sm">
                <tr>
                  <th className="p-4 font-medium min-w-[150px]">{t.dashboard.docSource}</th>
                  <th className="p-4 font-medium">{t.dashboard.articleTitle}</th>
                  <th className="p-4 font-medium">{t.dashboard.biasProb} <span className="text-xs opacity-50 ml-1">{t.dashboard.mediaControl}</span></th>
                  <th className="p-4 font-medium">{t.dashboard.predictedImpact}</th>
                  <th className="p-4 font-medium min-w-[80px]">{t.dashboard.details}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 flex-1 bg-[#151824]/50">
                {loading ? (
                  <tr><td colSpan={5} className="p-8 text-center text-gray-400 animate-pulse"><Loader2 className="w-6 h-6 mx-auto mb-2 animate-spin" /> {t.dashboard.fetching}</td></tr>
                ) : documents.map((doc) => (
                  <tr key={doc.id} className="hover:bg-white/5 transition-colors group cursor-pointer">
                    <td className="p-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        {doc.source}
                      </span>
                    </td>
                    <td className="p-4">
                      <p className="text-sm text-gray-200 font-medium line-clamp-1 group-hover:text-blue-400 transition-colors">{doc.title}</p>
                      <p className="text-xs text-gray-500 mt-1">{t.dashboard.justNow}</p>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-gray-800 rounded-full overflow-hidden shadow-inner border border-white/5">
                          <div
                            className={`h-full ${doc.bias_score > 0.4 ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gradient-to-r from-emerald-400 to-green-500'}`}
                            style={{ width: `${doc.bias_score * 100}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-300 font-medium">{Math.round(doc.bias_score * 100)}%</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`text-sm font-medium ${doc.impact?.includes('Threat') ? 'text-red-400' : doc.impact?.includes('Up') ? 'text-orange-400' : 'text-green-400'}`}>
                        {doc.impact?.includes('Threat') ? t.dashboard.supplyThreatened : doc.impact?.includes('Up') ? t.dashboard.priceUp : t.dashboard.stable}
                      </span>
                    </td>
                    <td className="p-4">
                      <button className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-md transition-colors border border-transparent hover:border-white/10">
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
