'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Sprout, MessageCircle, Leaf, Menu } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const BottomNav = () => {
    const pathname = usePathname();
    const { t } = useLanguage();

    const navItems = [
        { icon: Home, label: 'Home', href: '/dashboard' },
        { icon: Sprout, label: 'Soil', href: '/soil-scanner' },
        { icon: MessageCircle, label: 'Chat', href: '/chat' },
        { icon: Leaf, label: 'Leaf', href: '/leaf-doctor' },
        { icon: Menu, label: 'More', href: '/updates' },
    ];

    return (
        <div className="fixed bottom-6 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none">
            <nav className="glass bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl shadow-green-900/10 pointer-events-auto max-w-md w-full border border-white/40">
                <div className="flex justify-around items-center h-16 px-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex flex-col items-center justify-center w-14 h-14 rounded-xl transition-all duration-300 ${isActive
                                        ? 'bg-[#2D6A3E] text-white shadow-lg shadow-green-900/20 -translate-y-4 scale-110'
                                        : 'text-gray-400 hover:text-[#2D6A3E] hover:bg-green-50'
                                    }`}
                            >
                                <Icon
                                    size={20}
                                    strokeWidth={isActive ? 2.5 : 2}
                                />
                                {isActive && (
                                    <span className="text-[10px] font-bold mt-0.5 animate-scale-in">
                                        {item.label}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
};
