'use client';

import { useState, useCallback } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export const useTextToSpeech = () => {
    const [isSpeaking, setIsSpeaking] = useState(false);
    const { language } = useLanguage();

    const speak = useCallback((text: string) => {
        if (!('speechSynthesis' in window)) {
            console.warn('Browser does not support text-to-speech.');
            return;
        }

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        const langMap: Record<string, string> = {
            en: 'en-IN',
            hi: 'hi-IN',
            mr: 'mr-IN',
            ta: 'ta-IN',
            pa: 'pa-IN'
        };

        utterance.lang = langMap[language] || 'en-IN';

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.speak(utterance);
    }, [language]);

    const stop = useCallback(() => {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    }, []);

    return { isSpeaking, speak, stop };
};
