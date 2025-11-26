'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { ArrowLeft, Volume2, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { BottomNav } from '@/components/BottomNav';

export default function Updates() {
    const { t } = useLanguage();
    const { speak } = useTextToSpeech();

    const updates = [
        {
            id: 1,
            title: "PM-KISAN Installment Released",
            desc: "The 16th installment of PM-KISAN Samman Nidhi has been released. Check your bank account.",
            date: "Today",
            tag: "Subsidy"
        },
        {
            id: 2,
            title: "Subsidy on Drip Irrigation",
            desc: "Get up to 60% subsidy on installing drip irrigation systems under PMKSY.",
            date: "Yesterday",
            tag: "Irrigation"
        },
        {
            id: 3,
            title: "New MSP for Wheat Announced",
            desc: "Government has increased the Minimum Support Price (MSP) for Wheat by ₹150 per quintal.",
            date: "2 days ago",
            tag: "MSP"
        }
    ];

    const handleListen = (text: string) => {
        speak(text);
    };

    return (
        <div className="min-h-screen flex flex-col pb-20" style={{ background: '#FDFBF7' }}>
            <header className="bg-white shadow-sm p-4 flex items-center gap-4 sticky top-0 z-10">
                <Link href="/dashboard" className="p-2 hover:bg-gray-100 rounded-full">
                    <ArrowLeft size={24} style={{ color: '#2C3E50' }} />
                </Link>
                <h1 className="font-bold text-lg" style={{ color: '#2D6A3E' }}>{t('updates')}</h1>
            </header>

            <main className="flex-1 p-4 space-y-4">
                <h2 className="font-semibold text-lg px-1" style={{ color: '#2C3E50' }}>{t('schemes_title')}</h2>

                {updates.map((item) => (
                    <div key={item.id} className="bg-white p-5 rounded-xl shadow-sm border" style={{ borderColor: '#E5E7EB' }}>
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex gap-2 items-center">
                                <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: '#F5E6D3', color: '#2D6A3E' }}>
                                    {item.tag}
                                </span>
                                <span className="text-xs" style={{ color: '#7F8C8D' }}>
                                    {item.date}
                                </span>
                            </div>
                            <button
                                onClick={() => handleListen(`${item.title}. ${item.desc}`)}
                                className="p-2 rounded-full"
                                style={{ background: '#F5E6D3', minWidth: '40px', minHeight: '40px' }}
                            >
                                <Volume2 size={18} style={{ color: '#2D6A3E' }} />
                            </button>
                        </div>

                        <h3 className="font-bold text-lg mb-2" style={{ color: '#2C3E50' }}>{item.title}</h3>
                        <p className="text-sm leading-relaxed mb-3" style={{ color: '#7F8C8D' }}>{item.desc}</p>

                        <button className="font-medium text-sm flex items-center gap-1 hover:underline" style={{ color: '#2D6A3E' }}>
                            Read More <ExternalLink size={14} />
                        </button>
                    </div>
                ))}
            </main>

            <BottomNav />
        </div>
    );
}
