import React, { useState } from 'react';
import { LayoutDashboard, FileText, PieChart, Settings, Upload, CreditCard, LogOut } from 'lucide-react';
import FileUpload from '../components/FileUpload';
import FinancialCharts from '../components/FinancialCharts';

const Dashboard = () => {
    const [analysisResult, setAnalysisResult] = useState(null);
    return (
        <div className="flex h-screen bg-[#0a0a0f] text-white selection:bg-blue-500 selection:text-white font-sans overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-white/5 border-r border-white/10 flex flex-col backdrop-blur-md z-20">
                <div className="p-6 border-b border-white/10">
                    <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 text-transparent bg-clip-text">
                        FinHealth AI
                    </span>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <SidebarItem icon={<LayoutDashboard size={20} />} label="Overview" active />
                    <SidebarItem icon={<Upload size={20} />} label="Upload Data" />
                    <SidebarItem icon={<FileText size={20} />} label="Reports" />
                    <SidebarItem icon={<CreditCard size={20} />} label="Credit Health" />
                    <SidebarItem icon={<PieChart size={20} />} label="Analytics" />
                </nav>

                <div className="p-4 border-t border-white/10 space-y-2">
                    <SidebarItem icon={<Settings size={20} />} label="Settings" />
                    <SidebarItem icon={<LogOut size={20} />} label="Logout" danger />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto relative">
                {/* Background Gradients */}
                <div className="fixed inset-0 z-0 pointer-events-none">
                    <div className="absolute top-[-20%] left-[20%] w-[30%] h-[30%] bg-blue-600/10 rounded-full blur-[100px]" />
                    <div className="absolute bottom-[-20%] right-[20%] w-[30%] h-[30%] bg-purple-600/10 rounded-full blur-[100px]" />
                </div>

                {/* Header */}
                <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 bg-[#0a0a0f]/80 backdrop-blur-sm border-b border-white/5">
                    <h2 className="text-xl font-semibold text-white">Dashboard</h2>
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center font-bold">
                            JS
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <div className="p-8 relative z-10">
                    {/* Welcome Section */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold mb-2">Welcome back, John 👋</h1>
                        <p className="text-gray-400">Here's your financial health overview for this month.</p>
                    </div>

                    {/* Analysis Results or Upload */}
                    {!analysisResult ? (
                        <div className="mb-12">
                            <FileUpload onAnalysisComplete={setAnalysisResult} />
                        </div>
                    ) : (
                        <div className="mb-8 animate-fade-in-up">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">Analysis Results</h2>
                                <button onClick={() => setAnalysisResult(null)} className="text-sm text-blue-400 hover:underline">Upload New File</button>
                            </div>

                            {/* Insights Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                <StatCard
                                    title="Total Revenue"
                                    value={`$${analysisResult.summary.total_revenue.toLocaleString()}`}
                                    change="Detected"
                                    positive
                                />
                                <StatCard
                                    title="Net Profit"
                                    value={`$${analysisResult.summary.net_profit.toLocaleString()}`}
                                    change={`${((analysisResult.summary.net_profit / analysisResult.summary.total_revenue) * 100).toFixed(1)}% Margin`}
                                    positive={analysisResult.summary.net_profit > 0}
                                />
                                <StatCard
                                    title="Total Expenses"
                                    value={`$${analysisResult.summary.total_expenses.toLocaleString()}`}
                                    change="Detected"
                                    positive={false}
                                />
                            </div>

                            {/* AI Recommendations */}
                            <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-900/20 to-indigo-900/20 border border-blue-500/20">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                                        <FileText size={20} />
                                    </div>
                                    <h3 className="text-xl font-bold">AI Financial Advisor</h3>
                                </div>
                                <div className="prose prose-invert max-w-none">
                                    <p className="whitespace-pre-line text-gray-300 leading-relaxed">
                                        {analysisResult.ai_insights}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Charts Section */}
                    {!analysisResult && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 min-h-[300px] flex items-center justify-center">
                                <p className="text-gray-500">Financial Trends Chart Placeholder</p>
                            </div>
                            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 min-h-[300px] flex items-center justify-center">
                                <p className="text-gray-500">Recent Transactions / Uploads Logic</p>
                            </div>
                        </div>
                    )}

                    {analysisResult && (
                        <div className="mb-8">
                            <FinancialCharts data={analysisResult.data_preview} />
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

const SidebarItem = ({ icon, label, active, danger }) => (
    <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'} ${danger ? 'hover:bg-red-500/10 hover:text-red-400' : ''}`}>
        {icon}
        <span className="font-medium">{label}</span>
    </button>
);

const StatCard = ({ title, value, change, positive }) => (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
        <h3 className="text-gray-400 font-medium mb-1">{title}</h3>
        <div className="flex items-end justify-between">
            <span className="text-3xl font-bold text-white">{value}</span>
            <span className={`text-sm font-medium px-2 py-1 rounded-lg ${positive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                {change}
            </span>
        </div>
    </div>
);

export default Dashboard;
