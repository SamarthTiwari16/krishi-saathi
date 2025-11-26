'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Language } from '@/lib/translations';

export const LanguageSelector = () => {
    const { language, setLanguage } = useLanguage();

    const languages: { code: Language; label: string }[] = [
        { code: 'en', label: 'English' },
        { code: 'hi', label: 'हिंदी' },
        { code: 'mr', label: 'मराठी' },
        { code: 'ta', label: 'தமிழ்' },
        { code: 'pa', label: 'ਪੰਜਾਬੀ' },
    ];

    return (
        <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="font-semibold py-2 px-3 rounded-lg border-2 outline-none"
            style={{
                background: '#F5E6D3',
                color: '#2D6A3E',
                borderColor: '#2D6A3E',
                fontSize: '14px',
                minHeight: '40px'
            }}
        >
            {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                    {lang.label}
                </option>
            ))}
        </select>
    );
};
