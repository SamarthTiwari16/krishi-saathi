import { useState, useRef } from 'react';
import { Upload, Camera, X, ImageIcon, Loader2 } from 'lucide-react';
import Image from 'next/image';

interface ImageUploadProps {
    onImageSelect: (file: File) => void;
    isAnalyzing: boolean;
}

export default function ImageUpload({ onImageSelect, isAnalyzing }: ImageUploadProps) {
    const [preview, setPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            processFile(file);
        }
    };

    const processFile = (file: File) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result as string);
            onImageSelect(file);
        };
        reader.readAsDataURL(file);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
            processFile(file);
        }
    };

    const clearImage = () => {
        setPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            {!preview ? (
                <div
                    className="p-8 sm:p-12 text-center cursor-pointer hover:bg-gray-50 transition-colors border-2 border-dashed border-gray-200 m-4 rounded-xl"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                >
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Upload size={32} className="text-green-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        Upload Crop Photo
                    </h3>
                    <p className="text-gray-500 mb-6 max-w-sm mx-auto">
                        Drag & drop your leaf image here, or click to browse from your device.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <button className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                            <ImageIcon size={18} /> Select Image
                        </button>
                        <button
                            className="px-6 py-2.5 bg-white text-gray-700 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                            onClick={(e) => {
                                e.stopPropagation();
                                // Logic to trigger camera would go here if implemented specifically
                                fileInputRef.current?.click();
                            }}
                        >
                            <Camera size={18} /> Use Camera
                        </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-4">Supports JPG, PNG (Max 5MB)</p>
                </div>
            ) : (
                <div className="p-6">
                    <div className="relative w-full aspect-video bg-gray-100 rounded-xl overflow-hidden mb-6 group">
                        <Image
                            src={preview}
                            alt="Uploaded crop"
                            fill
                            className="object-contain"
                        />
                        {!isAnalyzing && (
                            <button
                                onClick={clearImage}
                                className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow-sm hover:bg-white text-gray-600 hover:text-red-500 transition-colors"
                            >
                                <X size={20} />
                            </button>
                        )}

                        {isAnalyzing && (
                            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white backdrop-blur-sm">
                                <Loader2 size={48} className="animate-spin mb-4 text-green-400" />
                                <p className="text-lg font-medium">Analyzing your crop...</p>
                                <p className="text-sm opacity-80">Identifying potential diseases</p>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
            />
        </div>
    );
}