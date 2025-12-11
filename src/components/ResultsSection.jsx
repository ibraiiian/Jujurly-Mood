import React from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Music, Play, Sparkles, Mic, Flame } from 'lucide-react';

const ResultsSection = ({ result, extraLoading, extraType, extraResult, generateExtraContent }) => {
    if (!result) return null;

    return (
        <section className="py-20 px-6 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white border-4 border-black rounded-3xl overflow-hidden shadow-[10px_10px_0px_0px_#6D28D9]"
            >
                {/* Header Mood */}
                <div className="bg-purple-700 p-8 text-center text-white border-b-4 border-black relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="text-8xl mb-4 animate-bounce">{result.emoji}</div>
                        <h2 className="text-4xl md:text-6xl font-black uppercase mb-2">{result.mood}</h2>
                        <p className="text-xl md:text-2xl font-medium italic opacity-90 max-w-2xl mx-auto">
                            "{result.description}"
                        </p>
                    </div>
                    {/* Background Pattern for Card */}
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
                        style={{ backgroundImage: 'radial-gradient(white 2px, transparent 2px)', backgroundSize: '20px 20px' }}>
                    </div>
                </div>

                {/* Playlist */}
                <div className="p-8 bg-white">
                    <h3 className="text-2xl font-black uppercase mb-6 flex items-center gap-2">
                        <Music className="text-purple-700" /> Playlist Pilihan:
                    </h3>
                    <div className="space-y-4 mb-8">
                        {result.playlist.map((song, idx) => (
                            <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border-2 border-black hover:bg-purple-50 transition-colors group">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white font-bold text-lg">
                                        {idx + 1}
                                    </div>
                                    <div>
                                        <div className="font-bold text-lg leading-tight">{song.title}</div>
                                        <div className="text-sm text-gray-600 font-medium">{song.artist}</div>
                                    </div>
                                </div>
                                <a
                                    href={`https://open.spotify.com/search/${encodeURIComponent(song.artist + " " + song.title)}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-2 bg-[#1DB954] hover:bg-[#1ed760] text-black px-4 py-2 rounded-full font-bold text-sm border-2 border-black shadow-[2px_2px_0px_0px_black] active:translate-y-1 active:shadow-none transition-all"
                                >
                                    <Play size={16} fill="black" /> Play
                                </a>
                            </div>
                        ))}
                    </div>

                    {/* --- EXTRA LLM FEATURES --- */}
                    <div className="border-t-4 border-black pt-8">
                        <h3 className="text-xl font-black uppercase mb-4 flex items-center gap-2">
                            <Sparkles className="text-yellow-500" /> Extra Vibe Check
                        </h3>

                        <div className="flex flex-wrap gap-4 mb-6">
                            <button
                                onClick={() => generateExtraContent('lyrics')}
                                disabled={extraLoading}
                                className="flex-1 bg-pink-100 hover:bg-pink-200 text-black px-4 py-3 rounded-xl font-bold border-2 border-black shadow-[4px_4px_0px_0px_black] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
                            >
                                <Mic size={20} />
                                {extraLoading && extraType === 'lyrics' ? 'Cooking...' : 'Bikinin Lirik Anthem'}
                            </button>
                            <button
                                onClick={() => generateExtraContent('roast')}
                                disabled={extraLoading}
                                className="flex-1 bg-orange-100 hover:bg-orange-200 text-black px-4 py-3 rounded-xl font-bold border-2 border-black shadow-[4px_4px_0px_0px_black] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2"
                            >
                                <Flame size={20} />
                                {extraLoading && extraType === 'roast' ? 'Cooking...' : 'Roast Vibe Gue'}
                            </button>
                        </div>

                        {/* Extra Content Display */}
                        <AnimatePresence mode="wait">
                            {extraResult && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    key={extraType}
                                    className={`p-6 rounded-xl border-2 border-black relative overflow-hidden ${extraType === 'lyrics' ? 'bg-pink-50' : 'bg-orange-50'}`}
                                >
                                    <div className="absolute top-2 right-2 opacity-20">
                                        {extraType === 'lyrics' ? <Mic size={48} /> : <Flame size={48} />}
                                    </div>
                                    <h4 className="font-black text-lg mb-2 uppercase">
                                        {extraType === 'lyrics' ? '🎵 Your Mood Anthem:' : '🔥 Spicy Roast:'}
                                    </h4>
                                    <p className="font-mono text-lg whitespace-pre-wrap leading-relaxed">
                                        {extraResult}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default ResultsSection;
