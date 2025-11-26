'use client';

import { useLanguage } from '@/context/LanguageContext';
import { WeatherCard } from '@/components/WeatherCard';
import { BottomNav } from '@/components/BottomNav';
import { LanguageSelector } from '@/components/LanguageSelector';
import Link from 'next/link';
import { Mic, Sprout, Leaf, Newspaper, User, Bell, Search, ArrowRight, Sun, Calendar, TrendingUp } from 'lucide-react';

export default function Dashboard() {
    const { t } = useLanguage();

    const features = [
        {
            title: 'Smart Soil Scanner',
            subtitle: 'Check soil health',
            icon: <Sprout className="w-8 h-8" />,
            bg: 'bg-[#E8F5E9]', // Light Green
            iconBg: 'bg-[#2D6A3E] text-white',
            href: '/soil-scanner',
            description: 'Analyze soil quality & get crop recommendations',
            action: 'Try Now'
        },
        {
            title: 'Leaf Doctor',
            subtitle: 'Diagnose diseases',
            icon: <Leaf className="w-8 h-8" />,
            bg: 'bg-[#E0F2F1]', // Light Teal
            iconBg: 'bg-[#00695C] text-white',
            href: '/leaf-doctor',
            description: 'Identify plant diseases with a simple photo',
            action: 'Try Now'
        },
        {
            title: 'Ask by Voice',
            subtitle: 'Get AI advice',
            icon: <Mic className="w-8 h-8" />,
            bg: 'bg-[#FFF3E0]', // Light Orange
            iconBg: 'bg-[#EF6C00] text-white',
            href: '/chat',
            description: 'Speak to our AI assistant in your language',
            action: 'Try Now'
        },
        {
            title: 'Krishi Updates',
            subtitle: 'Schemes & news',
            icon: <Newspaper className="w-8 h-8" />,
            bg: 'bg-[#E3F2FD]', // Light Blue
            iconBg: 'bg-[#1565C0] text-white',
            href: '/updates',
            description: 'Latest government schemes and farming news',
            action: 'View All'
        },
    ];

    const currentDate = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

    return (
        <div className="min-h-screen pb-32 bg-white font-sans">
            {/* Header */}
            <header className="sticky top-0 z-20 bg-white border-b border-gray-100 px-4 py-3 flex justify-between items-center">
                <div>
                    <h1 className="font-bold text-2xl text-[#1A2F23] leading-none">Krishi Saathi</h1>
                    <p className="text-xs text-green-600 font-bold uppercase tracking-wider mt-1 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                        Smart Assistant
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="relative p-2">
                        <Bell size={24} className="text-gray-600" />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                    </button>
                    <LanguageSelector />
                </div>
            </header>

            <main className="p-6 space-y-6 w-full mx-auto">
                {/* Welcome & Date */}
                <div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm font-medium mb-1">
                        <Calendar size={14} />
                        {currentDate}
                    </div>
                    <h2 className="text-3xl font-bold text-[#1A2F23]">Namaste, Farmer 🙏</h2>
                    <p className="text-gray-500">Here's your farm's health report.</p>
                </div>

                {/* Weather Banner */}
                <WeatherCard />

                {/* Quick Actions */}
                <div>
                    <h3 className="text-xl font-bold text-[#1A2F23] mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {features.map((feature, idx) => (
                            <Link key={idx} href={feature.href} className="block group">
                                <div className={`rounded-xl p-6 ${feature.bg} transition-transform duration-200 hover:-translate-y-1 h-full flex flex-col justify-between`}>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${feature.iconBg}`}>
                                            {feature.icon}
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-lg text-[#1A2F23] mb-1">{feature.title}</h4>
                                        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                                            {feature.description}
                                        </p>

                                        <div className="flex items-center text-sm font-bold text-gray-700 group-hover:text-black transition-colors">
                                            {feature.action} <ArrowRight size={16} className="ml-1" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Daily Tip */}
                <div className="bg-[#FFF8E1] rounded-xl p-6 border border-yellow-100 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-yellow-600 shadow-sm flex-shrink-0">
                        <Sun size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-[#1A2F23] mb-1 flex items-center gap-2">
                            Daily Tip
                            <span className="text-[10px] bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full border border-yellow-200">NEW</span>
                        </h4>
                        <p className="text-sm text-[#5D4037] leading-relaxed">
                            Drip irrigation can save up to 50% water compared to flood irrigation. Consider installing it for your cotton crops.
                        </p>
                    </div>
                </div>
            </main>

            {/* Floating Voice Button */}
            <Link href="/chat">
                <button
                    className="fixed bottom-24 right-6 w-14 h-14 rounded-full shadow-lg shadow-green-900/40 flex items-center justify-center z-40 bg-[#2D6A3E] text-white hover:scale-110 active:scale-95 transition-all duration-300"
                >
                    <Mic className="w-6 h-6" strokeWidth={2.5} />
                </button>
            </Link>

            <BottomNav />
        </div>
    );
}
