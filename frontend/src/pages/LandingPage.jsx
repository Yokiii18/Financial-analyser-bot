import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, ShieldCheck, Zap, Activity } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-[#0a0a0f] text-white selection:bg-blue-500 selection:text-white font-sans overflow-x-hidden">
            {/* Background Gradients */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
            </div>

            {/* Navbar */}
            <nav className="relative z-10 container mx-auto px-6 py-6 flex justify-between items-center backdrop-blur-md border-b border-white/5 bg-white/5">
                <div className="flex items-center gap-2">
                    <Activity className="text-blue-400 w-6 h-6" />
                    <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 text-transparent bg-clip-text">
                        FinHealth AI
                    </span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
                    <a href="#" className="hover:text-blue-400 transition-colors">Features</a>
                    <a href="#" className="hover:text-blue-400 transition-colors">Pricing</a>
                    <a href="#" className="hover:text-blue-400 transition-colors">About</a>
                </div>
                <div className="flex items-center gap-4">
                    <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Log In</button>
                    <button className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]">
                        Get Started
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative z-10 pt-20 pb-32 container mx-auto px-6 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm animate-fade-in-up">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-sm text-gray-300">AI-Powered Financial Intelligence v2.0</span>
                </div>

                <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
                    Master Your Business <br />
                    <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 text-transparent bg-clip-text">
                        Financial Health
                    </span>
                </h1>

                <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                    Upload your financial documents and let our advanced AI analyze cash flow, creditworthiness, and risks—providing actionable insights in seconds.
                </p>

                <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                    {/* CTA Button mimics the file upload trigger loosely for now, or just navigation */}
                    <Link to="/dashboard" className="group relative bg-white text-black px-8 py-4 rounded-full font-bold text-lg transition-all hover:bg-gray-200 hover:scale-105 flex items-center gap-2">
                        Start Free Assessment
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <button className="px-8 py-4 rounded-full font-semibold text-lg border border-white/20 hover:bg-white/5 transition-all flex items-center gap-2">
                        Watch Demo
                    </button>
                </div>
            </section>

            {/* Features Grid */}
            <section className="relative z-10 py-24 container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<BarChart3 className="w-8 h-8 text-blue-400" />}
                        title="Instant Analysis"
                        description="Process CSVs and PDFs in seconds to extract key financial metrics and health indicators."
                    />
                    <FeatureCard
                        icon={<Zap className="w-8 h-8 text-yellow-400" />}
                        title="AI Recommendations"
                        description="Get personalized, actionable advice to optimize cash flow and reduce operational costs."
                    />
                    <FeatureCard
                        icon={<ShieldCheck className="w-8 h-8 text-emerald-400" />}
                        title="Credit Readiness"
                        description="Evaluate your eligibility for loans and credit products from top banks and NBFCs."
                    />
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-blue-500/30 hover:bg-white/10 transition-all group hover:-translate-y-1">
        <div className="mb-6 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform">
            {icon}
        </div>
        <h3 className="text-2xl font-bold mb-3 text-white">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
);

export default LandingPage;
