"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { FileText, Download, BarChart2, PieChart } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { exportToCSV } from "@/lib/export";

export default function Reports() {
    const { t } = useLanguage();

    const reports = [
        { id: 1, name: "Q1 2024 Geopolitical Impact on Oil", type: "PDF", size: "2.4 MB", icon: BarChart2 },
        { id: 2, name: "Wheat Supply Chain Risk Assessment", type: "CSV", size: "128 KB", icon: FileText },
        { id: 3, name: "Monthly Threat Matrix - March", type: "PDF", size: "1.8 MB", icon: PieChart },
    ];

    const handleDownload = (report: any) => {
        if (report.type === "CSV") {
            const mockData = [
                { id: "1", risk: "High", detail: "Supply chain disrupted" },
                { id: "2", risk: "Medium", detail: "Alternative routes found" }
            ];
            exportToCSV(report.name.replace(/\s+/g, '_').toLowerCase() + ".csv", mockData);
        } else {
            alert(`${t.reports.download}: ${report.name} (${report.type}).\n\n(This is a mock implementation for ${report.type} files).`);
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-6 animate-in fade-in zoom-in duration-500">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
                        <FileText className="w-8 h-8 text-blue-400" />
                        {t.reports.title}
                    </h1>
                    <p className="text-gray-400 mt-2">
                        {t.reports.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reports.map((report) => (
                        <div key={report.id} className="glass p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all flex flex-col justify-between h-48">
                            <div className="flex items-start justify-between">
                                <div className="p-3 bg-blue-500/10 rounded-lg">
                                    <report.icon className="w-6 h-6 text-blue-400" />
                                </div>
                                <span className="text-xs font-medium text-gray-500 bg-white/5 px-2 py-1 rounded-md">{report.type}</span>
                            </div>

                            <div>
                                <h3 className="text-white font-semibold mt-4 mb-1 line-clamp-1">{report.name}</h3>
                                <p className="text-sm text-gray-500">{report.size}</p>
                            </div>

                            <button
                                onClick={() => handleDownload(report)}
                                className="mt-4 w-full flex items-center justify-center gap-2 py-2 bg-white/5 hover:bg-blue-500/20 text-blue-400 text-sm font-medium rounded-lg transition-colors border border-transparent hover:border-blue-500/30"
                            >
                                <Download className="w-4 h-4" />
                                {t.reports.download}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}
