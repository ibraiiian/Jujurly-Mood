import React from 'react';

const Footer = () => (
    <footer className="bg-purple-700 text-white py-12 border-t-4 border-black">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-black mb-4">JUJURLY MOOD.</h2>
            <p className="opacity-80 mb-8 font-medium">Dibikin pas lagi gabut, powered by Ibra.</p>
            <div className="text-sm font-bold opacity-60">
                &copy; {new Date().getFullYear()} Jujurly Mood Corp. All vibes reserved.
            </div>
        </div>
    </footer>
);

export default Footer;
