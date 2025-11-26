'use client';

import React, { useState } from 'react';
import { useCropRecommendation } from '../../hooks/useCropRecommendation';
import { Sprout, CloudRain, Thermometer, Droplets, MapPin, AlertCircle, CheckCircle } from 'lucide-react';

export default function CropRecommendationPage() {
    const { loading, error, data, getRecommendations } = useCropRecommendation();

    const [formData, setFormData] = useState({
        location: '',
        N: '',
        P: '',
        K: '',
        ph: '',
        temperature: '',
        humidity: '',
        rainfall: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Convert strings to numbers for API
        getRecommendations({
            location: formData.location,
            N: Number(formData.N),
            P: Number(formData.P),
            K: Number(formData.K),
            ph: Number(formData.ph),
            temperature: formData.temperature ? Number(formData.temperature) : undefined,
            humidity: formData.humidity ? Number(formData.humidity) : undefined,
            rainfall: formData.rainfall ? Number(formData.rainfall) : undefined
        });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <header className="bg-green-700 text-white p-6 rounded-b-3xl shadow-lg">
                <h1 className="text-2xl font-bold flex items-center gap-2">
                    <Sprout className="w-8 h-8" />
                    Crop Advisor
                </h1>
                <p className="text-green-100 mt-2">AI-powered farming recommendations</p>
            </header>

            <main className="p-4 max-w-screen-md mx-auto space-y-6">

                {/* Input Form */}
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Enter Field Details</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1">Location (City/District)</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    placeholder="e.g. Nashik"
                                    className="w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Nitrogen (N)</label>
                                <input
                                    type="number"
                                    name="N"
                                    value={formData.N}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Phosphorus (P)</label>
                                <input
                                    type="number"
                                    name="P"
                                    value={formData.P}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Potassium (K)</label>
                                <input
                                    type="number"
                                    name="K"
                                    value={formData.K}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-1">Soil pH</label>
                                <input
                                    type="number"
                                    step="0.1"
                                    name="ph"
                                    value={formData.ph}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none"
                                />
                            </div>
                        </div>

                        <div className="border-t border-gray-100 pt-4 mt-4">
                            <h3 className="text-sm font-medium text-gray-600 mb-3">Weather Conditions (Optional)</h3>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1">Temp (°C)</label>
                                    <input
                                        type="number"
                                        name="temperature"
                                        value={formData.temperature}
                                        onChange={handleChange}
                                        placeholder="Auto"
                                        className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1">Humidity (%)</label>
                                    <input
                                        type="number"
                                        name="humidity"
                                        value={formData.humidity}
                                        onChange={handleChange}
                                        placeholder="Auto"
                                        className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-500 mb-1">Rainfall (mm)</label>
                                    <input
                                        type="number"
                                        name="rainfall"
                                        value={formData.rainfall}
                                        onChange={handleChange}
                                        placeholder="Auto"
                                        className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-green-500 outline-none text-sm"
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors shadow-md disabled:opacity-70"
                        >
                            {loading ? 'Analyzing...' : 'Get Recommendation'}
                        </button>
                    </form>
                </section>

                {/* Error State */}
                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 border border-red-100">
                        <AlertCircle className="w-5 h-5" />
                        <p>{error}</p>
                    </div>
                )}

                {/* Results Section */}
                {data && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

                        {/* Weather Card */}
                        {data.weather && (
                            <div className="bg-blue-50 rounded-2xl p-5 border border-blue-100">
                                <h3 className="text-blue-800 font-semibold mb-3 flex items-center gap-2">
                                    <CloudRain className="w-5 h-5" />
                                    Current Weather in {data.location}
                                </h3>
                                <div className="grid grid-cols-3 gap-2 text-center">
                                    <div className="bg-white p-3 rounded-xl shadow-sm">
                                        <Thermometer className="w-6 h-6 text-orange-500 mx-auto mb-1" />
                                        <span className="text-sm text-gray-600">Temp</span>
                                        <p className="font-bold text-gray-800">{data.weather.temperature}°C</p>
                                    </div>
                                    <div className="bg-white p-3 rounded-xl shadow-sm">
                                        <Droplets className="w-6 h-6 text-blue-500 mx-auto mb-1" />
                                        <span className="text-sm text-gray-600">Humidity</span>
                                        <p className="font-bold text-gray-800">{data.weather.humidity}%</p>
                                    </div>
                                    <div className="bg-white p-3 rounded-xl shadow-sm">
                                        <CloudRain className="w-6 h-6 text-indigo-500 mx-auto mb-1" />
                                        <span className="text-sm text-gray-600">Rainfall</span>
                                        <p className="font-bold text-gray-800">{data.weather.rainfall}mm</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Recommendations */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-bold text-gray-800">Recommended Crops</h3>
                            {data.recommendations.map((rec, idx) => (
                                <div key={idx} className="bg-white rounded-2xl p-5 shadow-sm border border-green-100 flex justify-between items-center relative overflow-hidden">
                                    <div className="absolute left-0 top-0 bottom-0 w-2 bg-green-500"></div>
                                    <div>
                                        <h4 className="text-xl font-bold text-gray-800 capitalize">{rec.crop}</h4>
                                        <p className="text-sm text-gray-500 mt-1">{rec.reason}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="block text-2xl font-bold text-green-600">{rec.confidence.toFixed(0)}%</span>
                                        <span className="text-xs text-gray-400">Match</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Advice */}
                        {data.advice.length > 0 && (
                            <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100">
                                <h3 className="text-amber-800 font-semibold mb-3 flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5" />
                                    Expert Advice
                                </h3>
                                <ul className="space-y-2">
                                    {data.advice.map((tip, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-amber-900 text-sm">
                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></span>
                                            {tip}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
