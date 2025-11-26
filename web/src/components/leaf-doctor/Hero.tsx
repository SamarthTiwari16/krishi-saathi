import { Camera, Shield, Zap, Leaf } from 'lucide-react';

export default function Hero() {
    return (
        <div className="bg-gradient-to-b from-green-50 to-white py-12 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
                    Detect Crop Diseases in <span className="text-green-600">Seconds</span>
                </h1>
                <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                    Upload a photo of your crop leaf and get instant diagnosis with organic & chemical treatment recommendations.
                </p>

                <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-sm font-medium text-gray-700 mb-8">
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                        <Zap size={18} className="text-yellow-500" />
                        <span>Instant Analysis</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                        <Shield size={18} className="text-green-500" />
                        <span>95%+ Accuracy</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
                        <Leaf size={18} className="text-green-600" />
                        <span>Organic Solutions</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
