import { BookOpen, Phone, Download, Camera, ChevronRight } from 'lucide-react';

export default function Sidebar() {
    const diseases = [
        { name: 'Brown Spot', severity: 'Medium', color: 'text-yellow-600 bg-yellow-50' },
        { name: 'Leaf Blast', severity: 'High', color: 'text-red-600 bg-red-50' },
        { name: 'Hispa', severity: 'High', color: 'text-red-600 bg-red-50' },
        { name: 'Bacterial Blight', severity: 'High', color: 'text-red-600 bg-red-50' },
    ];

    return (
        <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-2">
                    <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-green-50 text-gray-700 hover:text-green-700 transition-colors text-sm font-medium group">
                        <span className="flex items-center gap-3">
                            <Camera size={18} /> Upload New Image
                        </span>
                        <ChevronRight size={16} className="text-gray-400 group-hover:text-green-600" />
                    </button>
                    <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-green-50 text-gray-700 hover:text-green-700 transition-colors text-sm font-medium group">
                        <span className="flex items-center gap-3">
                            <Download size={18} /> Download Guide
                        </span>
                        <ChevronRight size={16} className="text-gray-400 group-hover:text-green-600" />
                    </button>
                    <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-green-50 text-gray-700 hover:text-green-700 transition-colors text-sm font-medium group">
                        <span className="flex items-center gap-3">
                            <Phone size={18} /> Emergency Contact
                        </span>
                        <ChevronRight size={16} className="text-gray-400 group-hover:text-green-600" />
                    </button>
                </div>
            </div>

            {/* Disease Library */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900">Disease Library</h3>
                    <BookOpen size={18} className="text-gray-400" />
                </div>
                <div className="space-y-3">
                    {diseases.map((d, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100">
                            <span className="text-sm font-medium text-gray-700">{d.name}</span>
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${d.color}`}>
                                {d.severity}
                            </span>
                        </div>
                    ))}
                </div>
                <button className="w-full mt-4 text-sm text-green-600 font-medium hover:text-green-700">
                    View Full Library →
                </button>
            </div>

            {/* Tips */}
            <div className="bg-green-50 rounded-xl p-5 border border-green-100">
                <h3 className="font-bold text-green-800 mb-3">📸 Photography Tips</h3>
                <ul className="space-y-2 text-sm text-green-700">
                    <li className="flex items-start gap-2">
                        <span className="mt-1">•</span> Take clear, well-lit photos
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-1">•</span> Include both sides of leaves
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="mt-1">•</span> Avoid blurry or dark images
                    </li>
                </ul>
            </div>
        </div>
    );
}