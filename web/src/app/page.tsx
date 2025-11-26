'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Language } from '@/lib/translations';
import { useRouter } from 'next/navigation';
import { Sprout, Check, ArrowRight, Globe } from 'lucide-react';

export default function Home() {
  const { t, setLanguage, language } = useLanguage();
  const router = useRouter();

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
  };

  const handleContinue = () => {
    router.push('/onboarding');
  };

  const languages: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिंदी' },
    { code: 'mr', label: 'Marathi', native: 'मराठी' },
    { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
    { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  ];

  const features = [
    'Analyze soil health with a simple photo',
    'Diagnose crop diseases instantly',
    'Get expert advice in your language',
    'Weather-based farming tips',
    'Government scheme updates'
  ];

  return (
    <main className="min-h-screen flex flex-col bg-[#FDFBF7]">
      {/* Hero Section with Background Image */}
      <div
        className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden rounded-b-[40px] md:rounded-b-[80px] shadow-2xl"
      >
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1200")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.4)'
          }}
        />

        <div className="relative z-10 text-center text-white px-6 animate-in slide-in-from-bottom-8 duration-700 max-w-4xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-5 rounded-3xl backdrop-blur-md border border-white/20 shadow-xl animate-float">
              <Sprout className="w-16 h-16 md:w-24 md:h-24 text-white" strokeWidth={1.5} />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-3 tracking-tight">KrishiSaathi</h1>
          <p className="text-2xl md:text-3xl mb-4 font-medium text-green-100">कृषि साथी</p>
          <p className="text-white/90 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">Your AI-powered farming assistant for better crop decisions</p>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 px-6 py-8 -mt-10 relative z-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-16 items-start">

          {/* Language Selection Card */}
          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-gray-100 animate-in slide-in-from-bottom-8 duration-700 delay-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-green-100 rounded-full text-green-600">
                <Globe size={24} />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-[#1A2F23]">
                Select Your Language
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-8">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageSelect(lang.code)}
                  className={`p-4 rounded-2xl border transition-all text-left relative overflow-hidden group ${language === lang.code
                      ? 'border-[#2D6A3E] bg-[#E8F5E9] shadow-md'
                      : 'border-gray-100 bg-gray-50 hover:border-green-200'
                    }`}
                >
                  <div className={`font-bold text-lg mb-1 ${language === lang.code ? 'text-[#2D6A3E]' : 'text-[#2C3E50]'}`}>
                    {lang.native}
                  </div>
                  <div className="text-xs text-gray-500">{lang.label}</div>

                  {language === lang.code && (
                    <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#2D6A3E] flex items-center justify-center animate-scale-in">
                      <Check size={12} className="text-white" strokeWidth={3} />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={handleContinue}
              className="w-full bg-[#2D6A3E] text-white font-bold py-4 rounded-2xl shadow-lg shadow-green-900/20 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all text-lg"
            >
              Continue <ArrowRight size={20} />
            </button>
          </div>

          {/* Features List */}
          <div className="px-4 animate-in slide-in-from-bottom-8 duration-700 delay-300 md:pt-10">
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 text-center md:text-left">Why Choose Us</h2>
            <div className="grid gap-4">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 text-green-600">
                    <Check size={20} strokeWidth={3} />
                  </div>
                  <p className="text-base font-medium text-[#4A5D52]">{feature}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
