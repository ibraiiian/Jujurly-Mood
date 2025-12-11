import React from 'react';
import { motion } from "framer-motion";
import { Upload, X, Sparkles, Zap, Music, Star } from 'lucide-react';

const UploadSection = ({ image, loading, error, setImage, setResult, fileInputRef, handleFileChange, analyzeImage }) => {
    return (
        <section id="upload-area" className="py-20 px-4 relative overflow-hidden bg-purple-50">
            {/* Background Dot Grid */}
            <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(#cbd5e1 2px, transparent 2px)',
                backgroundSize: '24px 24px',
                opacity: 0.5
            }}></div>

            <div className="max-w-3xl mx-auto relative z-10">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    className="relative group"
                >
                    {/* Floating Doodles */}
                    <Zap className="absolute -top-12 -left-8 w-12 h-12 text-yellow-400 fill-yellow-400 drop-shadow-[2px_2px_0px_black] animate-bounce" style={{ animationDuration: '3s' }} />
                    <Music className="absolute -top-10 -right-6 w-10 h-10 text-pink-500 fill-pink-500 drop-shadow-[2px_2px_0px_black] animate-pulse" />
                    <Star className="absolute -bottom-8 left-10 w-14 h-14 text-blue-400 fill-blue-400 drop-shadow-[2px_2px_0px_black] animate-spin-slow" style={{ animationDuration: '10s' }} />

                    {/* THE CARD */}
                    <div className={`
            bg-white rounded-xl p-10 text-center cursor-pointer transition-all duration-300
            border-4 border-black
            shadow-[8px_8px_0px_0px_#6D28D9]
            hover:shadow-[12px_12px_0px_0px_#6D28D9]
            hover:-translate-y-1
          `}
                        onClick={() => !loading && fileInputRef.current.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/*"
                            className="hidden"
                        />

                        {image ? (
                            <div className="relative">
                                <img src={image} alt="Preview" className="w-64 h-64 object-cover mx-auto rounded-lg border-2 border-black shadow-[4px_4px_0px_0px_black]" />
                                <button
                                    onClick={(e) => { e.stopPropagation(); setImage(null); setResult(null); }}
                                    className="absolute -top-3 -right-3 bg-red-500 text-white p-2 rounded-full border-2 border-black hover:scale-110"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-4 py-8">
                                <div className="w-20 h-20 bg-purple-100 rounded-2xl flex items-center justify-center border-2 border-black mb-2">
                                    <Upload size={40} className="text-purple-700" />
                                </div>
                                <h3 className="text-3xl font-black uppercase">Upload Your Photo</h3>
                                <p className="text-gray-500 font-medium">Drag & drop or click to browse</p>
                                <div className="mt-4 bg-purple-700 text-white px-6 py-2 rounded-full font-bold border-2 border-black shadow-[2px_2px_0px_0px_black]">
                                    Choose File
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Action Button */}
                {image && !Boolean(handleFileChange.result) && ( // Check logic in App.jsx to match 'image && !result'
                    <div className="text-center mt-10">
                        <button
                            onClick={analyzeImage}
                            disabled={loading}
                            className={`
                px-10 py-4 rounded-full text-xl font-black uppercase tracking-wide
                border-3 border-black shadow-[6px_6px_0px_0px_black]
                transition-all active:translate-y-1 active:shadow-none
                ${loading ? 'bg-gray-300 cursor-not-allowed text-gray-500' : 'bg-green-400 hover:bg-green-300 text-black'}
              `}
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">
                                    <Sparkles className="animate-spin" /> Reading Vibes...
                                </span>
                            ) : (
                                "🔍 Analisa Mood Gue"
                            )}
                        </button>
                    </div>
                )}

                {error && (
                    <div className="mt-6 p-4 bg-red-100 border-2 border-red-500 text-red-700 font-bold text-center rounded-lg">
                        {error}
                    </div>
                )}
            </div>
        </section>
    );
};

export default UploadSection;
