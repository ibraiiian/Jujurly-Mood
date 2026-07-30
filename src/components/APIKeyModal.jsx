import React from 'react';

const APIKeyModal = ({ apiKey, setApiKey, setShowKeyInput }) => {
    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white p-6 rounded-2xl border-4 border-black shadow-[8px_8px_0px_0px_white] max-w-md w-full">
                <h3 className="text-2xl font-black mb-4">🔑 Setup Gemini API</h3>
                <p className="mb-4 text-sm text-gray-600">
                    Project ini butuh API Key Google Gemini biar otaknya jalan.
                    Dapetin gratis di <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-blue-600 underline" rel="noreferrer">aistudio.google.com</a>
                </p>
                <input
                    type="text"
                    placeholder="Paste API Key Gemini lo di sini..."
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full p-3 border-2 border-black rounded-lg mb-4 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                    onClick={() => setShowKeyInput(false)}
                    className="w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800"
                >
                    Simpan & Lanjut
                </button>
            </div>
        </div>
    );
};

export default APIKeyModal;
