'use client';

import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { ArrowLeft, Mic, Send, Bot, User, Loader2, Volume2, StopCircle, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { BottomNav } from '@/components/BottomNav';

export default function Chat() {
    const { t } = useLanguage();
    const { speak, stop: stopSpeaking, isSpeaking } = useTextToSpeech();
    const { isListening, startListening, stopListening, transcript } = useSpeechRecognition();

    const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
        { role: 'bot', text: 'Namaste! I am your Krishi Saathi AI. Ask me anything about farming, crops, or weather.' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (transcript) {
            setInput(transcript);
        }
    }, [transcript]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = input;
        setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
        setInput('');
        setIsLoading(true);

        try {
            // Simulate API call
            setTimeout(() => {
                const botResponse = "I can help you with that! Based on current weather conditions in your region, it's a good time to check for pests in your cotton crop. Would you like to know about specific pesticides?";
                setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
                setIsLoading(false);
                speak(botResponse);
            }, 1500);
        } catch (error) {
            console.error(error);
            setIsLoading(false);
        }
    };

    const toggleListening = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

    return (
        <div className="min-h-screen flex flex-col pb-24 bg-[#FDFBF7]">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-xl sticky top-0 z-10 border-b border-gray-100/50 px-4 py-3 flex items-center gap-4 shadow-sm">
                <Link href="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <ArrowLeft size={24} className="text-[#2C3E50]" />
                </Link>
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-400 to-amber-500 flex items-center justify-center text-white shadow-sm">
                        <Bot size={18} />
                    </div>
                    <div>
                        <h1 className="font-bold text-lg text-[#1A2F23] leading-none">Krishi Assistant</h1>
                        <p className="text-[10px] text-green-600 font-medium flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                            Online
                        </p>
                    </div>
                </div>
            </header>

            <main className="flex-1 p-4 max-w-5xl mx-auto w-full flex flex-col">
                <div className="flex-1 space-y-6 pb-4">
                    {messages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-in slide-in-from-bottom-2 duration-300`}
                        >
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${msg.role === 'user'
                                        ? 'bg-[#2D6A3E] text-white'
                                        : 'bg-gradient-to-tr from-orange-400 to-amber-500 text-white'
                                    }`}
                            >
                                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                            </div>

                            <div className={`flex flex-col gap-1 max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                <div
                                    className={`p-4 rounded-2xl shadow-sm text-sm leading-relaxed ${msg.role === 'user'
                                            ? 'bg-[#2D6A3E] text-white rounded-tr-none'
                                            : 'bg-white text-[#2C3E50] border border-gray-100 rounded-tl-none'
                                        }`}
                                >
                                    {msg.text}
                                </div>
                                {msg.role === 'bot' && (
                                    <button
                                        onClick={() => speak(msg.text)}
                                        className="text-gray-400 hover:text-[#2D6A3E] p-1 transition-colors"
                                    >
                                        <Volume2 size={14} />
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex gap-3 animate-in fade-in duration-300">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-400 to-amber-500 flex items-center justify-center text-white shadow-sm">
                                <Bot size={16} />
                            </div>
                            <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </main>

            {/* Input Area */}
            <div className="fixed bottom-24 left-0 right-0 px-4 pointer-events-none">
                <div className="max-w-5xl mx-auto pointer-events-auto">
                    {/* Quick Suggestions */}
                    <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
                        {['Crop Prices', 'Weather Today', 'Pest Control', 'Fertilizer'].map((suggestion) => (
                            <button
                                key={suggestion}
                                onClick={() => setInput(suggestion)}
                                className="bg-white/90 backdrop-blur-sm border border-gray-200 px-4 py-2 rounded-full text-xs font-semibold text-gray-600 whitespace-nowrap shadow-sm hover:bg-[#2D6A3E] hover:text-white transition-all"
                            >
                                <Sparkles size={12} className="inline mr-1" />
                                {suggestion}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white rounded-[2rem] shadow-2xl shadow-green-900/10 p-2 flex items-center gap-2 border border-gray-100">
                        <button
                            onClick={toggleListening}
                            className={`p-3 rounded-full transition-all duration-300 ${isListening
                                    ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-500/30'
                                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                }`}
                        >
                            {isListening ? <StopCircle size={24} /> : <Mic size={24} />}
                        </button>

                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                            placeholder={isListening ? "Listening..." : t('ask_voice')}
                            className="flex-1 bg-transparent border-none outline-none text-[#2C3E50] placeholder-gray-400 font-medium px-2"
                        />

                        <button
                            onClick={handleSend}
                            disabled={!input.trim() || isLoading}
                            className="p-3 bg-[#2D6A3E] text-white rounded-full shadow-lg shadow-green-900/20 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95 transition-all"
                        >
                            {isLoading ? <Loader2 size={24} className="animate-spin" /> : <Send size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            <BottomNav />
        </div>
    );
}
