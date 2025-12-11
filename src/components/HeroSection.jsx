import React from 'react';
import { motion } from "framer-motion";

const HeroSection = ({ image }) => (
    <section className="relative pt-20 pb-12 px-6 text-center max-w-5xl mx-auto">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6 text-black drop-shadow-sm">
                Muka Lo Gak Bisa <span className="text-purple-700">Bohong.</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto font-medium">
                Biar musik yang ngomong. Cek vibes lo sekarang, langsung dapet playlist yang paling <span className="font-bold text-purple-700">sabi</span>.
            </p>

            {!image && (
                <button
                    onClick={() => document.getElementById('upload-area').scrollIntoView({ behavior: 'smooth' })}
                    className="bg-purple-700 text-white px-8 py-4 rounded-full text-xl font-bold hover:-translate-y-1 transition-transform border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
                >
                    Cek Vibes Gue Sekarang
                </button>
            )}
        </motion.div>
    </section>
);

export default HeroSection;
