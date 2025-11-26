import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="font-bold text-lg text-green-800 mb-4">🌾 Leaf Doctor</h3>
                        <p className="text-gray-600 text-sm max-w-xs">
                            Empowering Indian farmers with AI-driven crop disease detection and expert agricultural advice.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Resources</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-green-700">Disease Library</a></li>
                            <li><a href="#" className="hover:text-green-700">Treatment Guides</a></li>
                            <li><a href="#" className="hover:text-green-700">Expert Contacts</a></li>
                            <li><a href="#" className="hover:text-green-700">Weather Updates</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-900 mb-4">Connect</h4>
                        <div className="flex space-x-4 mb-4">
                            <a href="#" className="text-gray-400 hover:text-green-600"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-green-600"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-green-600"><Instagram size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-green-600"><Youtube size={20} /></a>
                        </div>
                        <p className="text-xs text-gray-500">
                            © 2024 KrishiSaathi. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}