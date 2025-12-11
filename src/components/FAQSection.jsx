import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-2 border-black rounded-xl overflow-hidden mb-4 shadow-[4px_4px_0px_0px_#e5e7eb] hover:shadow-[4px_4px_0px_0px_#6D28D9] transition-shadow bg-white">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50"
            >
                <span className="font-bold text-lg">{question}</span>
                {isOpen ? <ChevronUp /> : <ChevronDown />}
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="p-5 pt-0 text-gray-600 border-t-2 border-gray-100">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQSection = () => {
    return (
        <section className="py-20 px-6 max-w-3xl mx-auto">
            <h2 className="text-4xl font-black uppercase text-center mb-10">
                Paling Sering <span className="text-purple-700">Ditanya</span>
            </h2>
            <FAQItem
                question="Ini beneran AI atau random doang?"
                answer="Beneran AI dong! Kita pake Google Gemini Vision yang canggih buat baca ekspresi muka lo sampe ke detail terkecil."
            />
            <FAQItem
                question="Foto gue disimpen gak?"
                answer="Santai, foto lo cuma diproses di browser terus dikirim ke AI buat dianalisa sekali doang. Gak kita simpen di database."
            />
            <FAQItem
                question="Kenapa lagunya kadang gak nyambung?"
                answer="Namanya juga AI, kadang dia lagi mood swing juga. Tapi mostly dia 'peka' banget kok sama muka lo."
            />
        </section>
    );
};

export default FAQSection;
