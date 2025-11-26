'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useRouter } from 'next/navigation';
import { User, MapPin, Ruler, Droplets, Sprout, ArrowRight, Leaf } from 'lucide-react';

export default function Onboarding() {
    const { t } = useLanguage();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        router.push('/dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7] relative overflow-hidden font-sans">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-green-100/40 rounded-full blur-3xl"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-yellow-100/40 rounded-full blur-3xl"></div>
            </div>

            <div className="w-full max-w-[95%] p-4 relative z-10 grid md:grid-cols-2 gap-12 items-center">

                {/* Left Side: Welcome Visuals */}
                <div className="hidden md:flex flex-col justify-center space-y-10 p-12">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-bold mb-4">
                            <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></span>
                            AI-Powered Farming
                        </div>
                        <h1 className="text-6xl font-bold text-[#1A2F23] leading-tight mb-6">
                            Welcome to <br />
                            <span className="text-[#2D6A3E]">Krishi Saathi</span>
                        </h1>
                        <p className="text-xl text-[#4A5D52] max-w-lg leading-relaxed">
                            Your personal smart farming assistant. Get real-time weather, soil health analysis, and crop advisory in your language.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-50 flex items-start gap-4">
                            <div className="p-3 bg-green-50 rounded-lg text-green-700">
                                <Sprout size={28} />
                            </div>
                            <div>
                                <h3 className="font-bold text-[#1A2F23] text-lg">Crop Health</h3>
                                <p className="text-sm text-gray-500 mt-1">Instant disease diagnosis</p>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-50 flex items-start gap-4">
                            <div className="p-3 bg-blue-50 rounded-lg text-blue-700">
                                <Droplets size={28} />
                            </div>
                            <div>
                                <h3 className="font-bold text-[#1A2F23] text-lg">Soil Analysis</h3>
                                <p className="text-sm text-gray-500 mt-1">AI-based recommendations</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form Card - COMPLETELY REDESIGNED */}
                <div className="relative">
                    {/* Background Glow Effect */}
                    <div className="absolute -inset-4 bg-gradient-to-r from-[#2D6A3E] via-[#4CAF50] to-[#81C784] rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200 animate-pulse"></div>

                    {/* Main Card */}
                    <div className="relative bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/60 p-12 md:p-16 overflow-hidden group hover:shadow-3xl transition-all duration-500 min-h-[85vh] flex flex-col justify-center">

                        {/* Animated Background Pattern */}
                        <div className="absolute inset-0 opacity-[0.03]">
                            <div className="absolute top-10 left-10 w-20 h-20 bg-green-500 rounded-full animate-bounce"></div>
                            <div className="absolute bottom-20 right-16 w-16 h-16 bg-yellow-500 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
                            <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
                        </div>

                        {/* Floating Leaves */}
                        <div className="absolute top-8 right-12 text-green-300/40 animate-float">
                            <Leaf size={24} />
                        </div>
                        <div className="absolute bottom-16 left-10 text-yellow-300/30 animate-float" style={{ animationDelay: '1.5s' }}>
                            <Leaf size={20} />
                        </div>

                        {/* Header Section */}
                        <div className="text-center mb-12 relative">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl mb-6 shadow-inner border border-white">
                                <Sprout className="text-[#2D6A3E]" size={28} />
                            </div>
                            <h2 className="text-4xl font-bold bg-gradient-to-r from-[#1A2F23] via-[#2D6A3E] to-[#4CAF50] bg-clip-text text-transparent mb-4">
                                Complete Your Profile
                            </h2>
                            <p className="text-gray-600 text-lg font-medium max-w-md mx-auto leading-relaxed">
                                Help us personalize your farming journey with AI-powered insights
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8 relative">
                            {/* Name Input */}
                            <div className="group">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="flex items-center justify-center w-8 h-8 bg-green-100 rounded-lg">
                                        <User size={16} className="text-[#2D6A3E]" />
                                    </div>
                                    <label className="text-sm font-bold text-[#2D6A3E] uppercase tracking-wider">
                                        Full Name
                                    </label>
                                </div>
                                <div className="relative">
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-6 py-5 rounded-2xl bg-white border-2 border-gray-100 focus:border-[#2D6A3E] focus:bg-white outline-none transition-all duration-300 font-medium text-[#1A2F23] placeholder:text-gray-400 text-lg shadow-lg hover:shadow-xl focus:shadow-2xl focus:shadow-green-100/50 backdrop-blur-sm"
                                        placeholder="e.g. Ramesh Kumar"
                                    />
                                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-50/50 to-emerald-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10"></div>
                                </div>
                            </div>

                            {/* Location Input */}
                            <div className="group">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg">
                                        <MapPin size={16} className="text-blue-600" />
                                    </div>
                                    <label className="text-sm font-bold text-[#2D6A3E] uppercase tracking-wider">
                                        Village / District
                                    </label>
                                </div>
                                <div className="relative">
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-6 py-5 rounded-2xl bg-white border-2 border-gray-100 focus:border-[#2D6A3E] focus:bg-white outline-none transition-all duration-300 font-medium text-[#1A2F23] placeholder:text-gray-400 text-lg shadow-lg hover:shadow-xl focus:shadow-2xl focus:shadow-green-100/50 backdrop-blur-sm"
                                        placeholder="e.g. Wardha, Maharashtra"
                                    />
                                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-50/50 to-cyan-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10"></div>
                                </div>
                            </div>

                            {/* Grid Inputs */}
                            <div className="grid grid-cols-2 gap-6">
                                {/* Land Input */}
                                <div className="group">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="flex items-center justify-center w-8 h-8 bg-amber-100 rounded-lg">
                                            <Ruler size={16} className="text-amber-600" />
                                        </div>
                                        <label className="text-sm font-bold text-[#2D6A3E] uppercase tracking-wider">
                                            Land (Acres)
                                        </label>
                                    </div>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            step="0.1"
                                            className="w-full px-6 py-5 rounded-2xl bg-white border-2 border-gray-100 focus:border-[#2D6A3E] focus:bg-white outline-none transition-all duration-300 font-medium text-[#1A2F23] text-lg shadow-lg hover:shadow-xl focus:shadow-2xl focus:shadow-green-100/50 backdrop-blur-sm"
                                            placeholder="2.5"
                                        />
                                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-50/50 to-yellow-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10"></div>
                                    </div>
                                </div>

                                {/* Crop Select */}
                                <div className="group">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="flex items-center justify-center w-8 h-8 bg-emerald-100 rounded-lg">
                                            <Sprout size={16} className="text-emerald-600" />
                                        </div>
                                        <label className="text-sm font-bold text-[#2D6A3E] uppercase tracking-wider">
                                            Main Crop
                                        </label>
                                    </div>
                                    <div className="relative">
                                        <select
                                            className="w-full px-6 py-5 rounded-2xl bg-white border-2 border-gray-100 focus:border-[#2D6A3E] focus:bg-white outline-none transition-all duration-300 font-medium text-[#1A2F23] appearance-none cursor-pointer text-lg shadow-lg hover:shadow-xl focus:shadow-2xl focus:shadow-green-100/50 backdrop-blur-sm"
                                        >
                                            <option value="cotton">Cotton</option>
                                            <option value="wheat">Wheat</option>
                                            <option value="soybean">Soybean</option>
                                            <option value="paddy">Paddy</option>
                                        </select>
                                        <div className="absolute right-6 top-1/2 transform -translate-y-1/2 pointer-events-none">
                                            <div className="w-2 h-2 border-r-2 border-b-2 border-[#2D6A3E] transform rotate-45"></div>
                                        </div>
                                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-emerald-50/50 to-green-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-[#2D6A3E] via-[#4CAF50] to-[#81C784] hover:from-[#1B4326] hover:via-[#2D6A3E] hover:to-[#4CAF50] text-white font-bold py-5 rounded-2xl shadow-2xl shadow-green-900/30 flex items-center justify-center gap-3 transition-all duration-500 transform hover:-translate-y-1 hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:scale-100 mt-10 group relative overflow-hidden"
                            >
                                {/* Shimmer Effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

                                {/* Button Content */}
                                {loading ? (
                                    <span className="flex items-center gap-3 relative z-10">
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span className="font-semibold text-lg">Setting up your farm...</span>
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-3 relative z-10">
                                        <span className="font-semibold text-lg">Start Growing</span>
                                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                                    </span>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes float {
                    0%, 100% { 
                        transform: translateY(0px) rotate(0deg); 
                    }
                    50% { 
                        transform: translateY(-10px) rotate(5deg); 
                    }
                }
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
}