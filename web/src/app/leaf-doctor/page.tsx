'use client';

import { useState } from 'react';
import Header from '@/components/leaf-doctor/Header';
import Hero from '@/components/leaf-doctor/Hero';
import ImageUpload from '@/components/leaf-doctor/ImageUpload';
import ResultsDisplay from '@/components/leaf-doctor/ResultsDisplay';
import Sidebar from '@/components/leaf-doctor/Sidebar';
import Footer from '@/components/leaf-doctor/Footer';
import { useLanguage } from '@/context/LanguageContext';

export default function LeafDoctor() {
    const { language } = useLanguage();
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const handleImageSelect = async (file: File) => {
        setIsAnalyzing(true);
        setResult(null);
        setError(null);

        try {
            // Convert file to base64
            const reader = new FileReader();
            reader.readAsDataURL(file);

            reader.onloadend = async () => {
                const base64String = (reader.result as string).split(',')[1];

                try {
                    const response = await fetch('/api/analyze', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            image: base64String,
                            language: language === 'hi' ? 'hindi' : 'english'
                        }),
                    });

                    const data = await response.json();

                    if (!response.ok) {
                        throw new Error(data.error || 'Analysis failed');
                    }

                    setResult(data);
                } catch (err: any) {
                    console.error('Analysis error:', err);
                    setError(err.message || 'Failed to analyze image. Please try again.');
                } finally {
                    setIsAnalyzing(false);
                }
            };
        } catch (err) {
            console.error('File processing error:', err);
            setError('Failed to process image file.');
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            <Header />

            <main>
                {!result && <Hero />}

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                        {/* Main Content Area */}
                        <div className="lg:col-span-8 space-y-8">
                            {!result && (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    <ImageUpload
                                        onImageSelect={handleImageSelect}
                                        isAnalyzing={isAnalyzing}
                                    />
                                    {error && (
                                        <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200 text-center">
                                            {error}
                                        </div>
                                    )}
                                </div>
                            )}

                            {result && (
                                <div>
                                    <div className="flex justify-between items-center mb-6">
                                        <h2 className="text-2xl font-bold text-gray-900">Analysis Results</h2>
                                        <button
                                            onClick={() => setResult(null)}
                                            className="text-sm font-medium text-green-600 hover:text-green-700 hover:underline"
                                        >
                                            Analyze Another Image
                                        </button>
                                    </div>
                                    <ResultsDisplay result={result} />
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-24">
                                <Sidebar />
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
