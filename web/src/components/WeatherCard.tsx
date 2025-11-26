'use client';

import { useLanguage } from '@/context/LanguageContext';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';
import { CloudRain, Volume2, AlertTriangle, Thermometer, Sun, Wind, Cloud, Droplets } from 'lucide-react';
import { useEffect, useState } from 'react';

export const WeatherCard = () => {
    const { t, language } = useLanguage();
    const { speak } = useTextToSpeech();

    const [weather, setWeather] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [alerts, setAlerts] = useState<string[]>([]);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/weather?location=Wardha');
                const data = await response.json();
                setWeather(data);

                const newAlerts = [];
                if (data.rainProbability > 80) newAlerts.push('Heavy Rain Alert');
                if (data.temp > 35) newAlerts.push('Heat Alert');
                if (data.alerts) newAlerts.push(...data.alerts);
                setAlerts(newAlerts);
            } catch (error) {
                console.error('Failed to fetch weather:', error);
                // Fallback mock data
                setWeather({
                    temp: 32,
                    condition: "Sunny",
                    rainProbability: 10,
                    location: "Wardha"
                });
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();
    }, [language]);

    if (loading || !weather) {
        return <div className="w-full h-48 bg-gray-100 rounded-xl animate-pulse"></div>;
    }

    const handlePlayAdvisory = () => {
        const location = weather.location || 'Wardha';
        const alertText = alerts.length > 0 ? `Alerts: ${alerts.join('. ')}` : 'No severe weather alerts.';
        const fullText = `Today's weather in ${location}: ${weather.temp} degrees celsius, ${weather.condition}. ${alertText}`;
        speak(fullText);
    };

    return (
        <div className="w-full bg-[#2980B9] text-white rounded-xl overflow-hidden shadow-md relative">
            {/* Main Bar */}
            <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">

                {/* Left: Info */}
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 text-blue-100 font-medium">
                        <Thermometer size={18} />
                        <span>Today's Weather</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-5xl font-bold">{weather.temp}°C</div>
                        <div>
                            <div className="text-lg font-medium">{weather.condition}</div>
                            <div className="text-sm text-blue-100 flex items-center gap-1">
                                <CloudRain size={14} />
                                Rain Forecast: {weather.rainProbability}%
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Alerts & Action */}
                <div className="flex items-center gap-4">
                    {alerts.length > 0 && (
                        <div className="flex flex-col gap-1">
                            {alerts.map((alert, idx) => (
                                <div key={idx} className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg text-sm font-medium flex items-center gap-2 text-yellow-100 border border-white/10">
                                    <AlertTriangle size={14} />
                                    {alert}
                                </div>
                            ))}
                        </div>
                    )}
                    <button
                        onClick={handlePlayAdvisory}
                        className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-md"
                    >
                        <Volume2 size={24} />
                    </button>
                </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-white/10 to-transparent pointer-events-none"></div>
            <CloudRain size={120} className="absolute -right-4 -top-4 text-white/10 pointer-events-none" />
        </div>
    );
};
