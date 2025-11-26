import Link from 'next/link';
import { ArrowLeft, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Header() {
    const { t, language, setLanguage } = useLanguage();

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <ArrowLeft size={24} className="text-gray-700" />
                    </Link>
                    <div className="flex flex-col">
                        <h1 className="font-bold text-xl text-green-800 flex items-center gap-2">
                            🌾 Leaf Doctor
                        </h1>
                        <span className="text-xs text-gray-500 hidden sm:block">AI-Powered Crop Disease Detection</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
                        <Link href="/dashboard" className="hover:text-green-700 transition-colors">Home</Link>
                        <Link href="#" className="hover:text-green-700 transition-colors">How It Works</Link>
                        <Link href="#" className="hover:text-green-700 transition-colors">Disease Library</Link>
                    </nav>

                    <button
                        onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 hover:bg-gray-50 transition-colors text-sm font-medium"
                    >
                        <Globe size={16} />
                        {language === 'en' ? 'English' : 'हिंदी'}
                    </button>
                </div>
            </div>
        </header>
    );
}