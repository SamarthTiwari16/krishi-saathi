import { useState } from 'react';
import { AlertTriangle, CheckCircle, Leaf, Shield, AlertOctagon, Info, ChevronDown, ChevronUp, Volume2 } from 'lucide-react';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';

interface ResultsDisplayProps {
    result: any;
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
    const [activeTab, setActiveTab] = useState<'organic' | 'chemical' | 'prevention' | 'safety'>('organic');
    const [showDetails, setShowDetails] = useState(false);
    const { speak } = useTextToSpeech();

    if (!result) return null;

    const { prediction, recommendation } = result;
    const { disease, confidence, confidence_level, disease_info } = prediction;
    const isHealthy = disease === 'Healthy' || disease === 'Healthy Rice Plant';

    const getSeverityColor = (severity: string) => {
        switch (severity?.toLowerCase()) {
            case 'high': return 'bg-red-100 text-red-800 border-red-200';
            case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const handleSpeak = () => {
        const text = `Disease detected: ${disease_info.name || disease}. ${recommendation.message}. Key symptoms include: ${disease_info.symptoms?.slice(0, 2).join(', ')}.`;
        speak(text);
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Main Prediction Card */}
            <div className={`bg-white rounded-2xl shadow-sm border-l-8 overflow-hidden ${isHealthy ? 'border-l-green-500' : 'border-l-red-500'}`}>
                <div className="p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${getSeverityColor(disease_info.severity)}`}>
                                    {disease_info.severity || 'Unknown'} Severity
                                </span>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${confidence_level === 'HIGH' ? 'bg-green-100 text-green-800 border-green-200' : 'bg-yellow-100 text-yellow-800 border-yellow-200'}`}>
                                    {confidence_level} Confidence
                                </span>
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-1">{disease_info.name || disease}</h2>
                            <p className="text-lg text-gray-600 font-medium">{disease_info.hindi_name}</p>
                        </div>

                        <div className="text-right hidden sm:block">
                            <div className="text-4xl font-bold text-gray-900">{(confidence * 100).toFixed(0)}%</div>
                            <div className="text-sm text-gray-500">Match Score</div>
                        </div>
                    </div>

                    {/* Confidence Bar */}
                    <div className="w-full bg-gray-100 rounded-full h-3 mb-8">
                        <div
                            className={`h-3 rounded-full transition-all duration-1000 ${isHealthy ? 'bg-green-500' : 'bg-red-500'}`}
                            style={{ width: `${confidence * 100}%` }}
                        ></div>
                    </div>

                    {/* Key Symptoms */}
                    {!isHealthy && disease_info.symptoms && (
                        <div className="mb-8">
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                                <AlertOctagon size={16} className="text-red-500" /> Key Symptoms
                            </h3>
                            <ul className="grid sm:grid-cols-2 gap-3">
                                {disease_info.symptoms.map((symptom: string, idx: number) => (
                                    <li key={idx} className="flex items-start gap-2 text-gray-700 bg-gray-50 p-3 rounded-lg">
                                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                                        <span className="text-sm">{symptom}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={handleSpeak}
                            className="px-4 py-2 bg-green-50 text-green-700 rounded-lg font-medium hover:bg-green-100 transition-colors flex items-center gap-2"
                        >
                            <Volume2 size={18} /> Listen to Diagnosis
                        </button>
                        <button
                            onClick={() => setShowDetails(!showDetails)}
                            className="px-4 py-2 bg-gray-50 text-gray-700 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center gap-2"
                        >
                            <Info size={18} /> {showDetails ? 'Hide Details' : 'View Disease Details'}
                            {showDetails ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                    </div>
                </div>

                {/* Expandable Details */}
                {showDetails && (
                    <div className="bg-gray-50 p-6 border-t border-gray-100 animate-in slide-in-from-top-2">
                        <div className="grid sm:grid-cols-2 gap-6 text-sm">
                            <div>
                                <h4 className="font-bold text-gray-900 mb-2">Causes</h4>
                                <ul className="list-disc list-inside text-gray-600 space-y-1">
                                    {disease_info.causes?.map((cause: string, i: number) => (
                                        <li key={i}>{cause}</li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-900 mb-2">Impact</h4>
                                <p className="text-gray-600 mb-2"><span className="font-medium">Economic:</span> {disease_info.economic_impact}</p>
                                <p className="text-gray-600"><span className="font-medium">Recovery:</span> {disease_info.recovery_time}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Treatment Tabs */}
            {!isHealthy && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="flex overflow-x-auto border-b border-gray-200 scrollbar-hide">
                        <button
                            onClick={() => setActiveTab('organic')}
                            className={`flex-1 min-w-[120px] py-4 px-6 text-sm font-bold border-b-2 transition-colors flex items-center justify-center gap-2 ${activeTab === 'organic' ? 'border-green-500 text-green-700 bg-green-50' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            <Leaf size={18} /> Organic
                        </button>
                        <button
                            onClick={() => setActiveTab('chemical')}
                            className={`flex-1 min-w-[120px] py-4 px-6 text-sm font-bold border-b-2 transition-colors flex items-center justify-center gap-2 ${activeTab === 'chemical' ? 'border-blue-500 text-blue-700 bg-blue-50' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            <AlertTriangle size={18} /> Chemical
                        </button>
                        <button
                            onClick={() => setActiveTab('prevention')}
                            className={`flex-1 min-w-[120px] py-4 px-6 text-sm font-bold border-b-2 transition-colors flex items-center justify-center gap-2 ${activeTab === 'prevention' ? 'border-orange-500 text-orange-700 bg-orange-50' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            <Shield size={18} /> Prevention
                        </button>
                        <button
                            onClick={() => setActiveTab('safety')}
                            className={`flex-1 min-w-[120px] py-4 px-6 text-sm font-bold border-b-2 transition-colors flex items-center justify-center gap-2 ${activeTab === 'safety' ? 'border-red-500 text-red-700 bg-red-50' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                        >
                            <AlertOctagon size={18} /> Safety
                        </button>
                    </div>

                    <div className="p-6 sm:p-8 min-h-[200px]">
                        {activeTab === 'organic' && (
                            <div className="space-y-4 animate-in fade-in">
                                <h3 className="text-lg font-bold text-green-800 mb-4">Organic Treatment Options</h3>
                                <ul className="space-y-3">
                                    {disease_info.treatment_organic?.map((item: string, idx: number) => (
                                        <li key={idx} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                                            <CheckCircle size={20} className="text-green-600 shrink-0 mt-0.5" />
                                            <span className="text-green-900">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {activeTab === 'chemical' && (
                            <div className="space-y-4 animate-in fade-in">
                                <h3 className="text-lg font-bold text-blue-800 mb-4">Chemical Control Measures</h3>
                                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-4 rounded-r-lg">
                                    <p className="text-sm text-blue-800 font-medium">⚠️ Always follow label instructions and dosage recommendations.</p>
                                </div>
                                <ul className="space-y-3">
                                    {disease_info.treatment_chemical?.map((item: string, idx: number) => (
                                        <li key={idx} className="flex items-start gap-3 p-3 bg-blue-50/50 rounded-lg border border-blue-100">
                                            <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 shrink-0" />
                                            <span className="text-gray-800">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {activeTab === 'prevention' && (
                            <div className="space-y-4 animate-in fade-in">
                                <h3 className="text-lg font-bold text-orange-800 mb-4">Preventive Measures</h3>
                                <ul className="space-y-3">
                                    {disease_info.prevention?.map((item: string, idx: number) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <Shield size={20} className="text-orange-500 shrink-0 mt-0.5" />
                                            <span className="text-gray-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {activeTab === 'safety' && (
                            <div className="space-y-4 animate-in fade-in">
                                <h3 className="text-lg font-bold text-red-800 mb-4">Farmer Safety Guidelines</h3>
                                <ul className="grid sm:grid-cols-2 gap-4">
                                    {disease_info.safety_measures?.map((item: string, idx: number) => (
                                        <li key={idx} className="flex items-center gap-3 p-4 bg-red-50 rounded-lg border border-red-100 text-red-900 font-medium">
                                            <AlertOctagon size={20} className="text-red-500 shrink-0" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}