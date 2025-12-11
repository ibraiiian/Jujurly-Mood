import React from 'react';

const Navbar = () => {
    return (
        <nav className="flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
            <div className="flex items-center gap-2">
                {/* Simple Logo Icon */}
                <div className="w-10 h-10 bg-purple-700 rounded-lg border-2 border-black flex items-center justify-center">
                    <span className="text-2xl">🤫</span>
                </div>
                <span className="text-2xl font-black tracking-tighter">JUJURLY MOOD.</span>
            </div>
        </nav>
    );
};

export default Navbar;

