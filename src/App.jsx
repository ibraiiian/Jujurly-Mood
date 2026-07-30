import React, { useState, useRef } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import UploadSection from './components/UploadSection';
import ResultsSection from './components/ResultsSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

// --- CONFIGURATION ---
// Mengambil API Key dari environment variable (file .env)
const DEFAULT_GEMINI_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const App = () => {
  const apiKey = DEFAULT_GEMINI_KEY;

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // New State for Extra LLM Features
  const [extraLoading, setExtraLoading] = useState(false);
  const [extraResult, setExtraResult] = useState(null);
  const [extraType, setExtraType] = useState(null); // 'lyrics' or 'roast'

  const fileInputRef = useRef(null);

  // --- LOGIC: IMAGE HANDLING ---
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        setResult(null); // Reset result on new upload
        setExtraResult(null); // Reset extra result
      };
      reader.readAsDataURL(file);
    }
  };

  // --- LOGIC: GEMINI AI (VISION) ---
  const analyzeImage = async () => {

    setLoading(true);
    setError("");
    setExtraResult(null);

    try {
      if (!apiKey || apiKey === "YOUR_GEMINI_API_KEY") {
        throw new Error("API Key Gemini belum diisi. Masukkan API Key di file .env terlebih dahulu.");
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
        generationConfig: { responseMimeType: "application/json" }
      });

      const prompt = `Analyze the facial expression in this image. 
Return a strict JSON object (no markdown formatting, no code blocks) with the following fields:
- "mood": (string) Use Indonesian Gen Z slang (e.g., "Galau Brutal", "Happy Parah", "Chill Abiz", "Burnout", "Tantrum").
- "emoji": (string) A single matching emoji.
- "description": (string) A witty, short comment in Indonesian slang addressing the user directly (max 2 sentences).
- "playlist": (array of 3 objects) Each containing "artist" and "title" that matches the mood perfectly.
Only return valid JSON, nothing else.`;

      // Extract base64 data from data URL
      const base64Data = image.split(',')[1];
      const mimeType = image.split(';')[0].split(':')[1] || "image/jpeg";

      const imagePart = {
        inlineData: {
          data: base64Data,
          mimeType: mimeType
        }
      };

      const res = await model.generateContent([prompt, imagePart]);
      const response = await res.response;
      let text = response.text();

      // Cleanup JSON string if AI adds markdown code blocks
      text = text.replace(/```json/g, "").replace(/```/g, "").trim();

      const data = JSON.parse(text);
      setResult(data);
    } catch (err) {
      console.error("Gemini Error Details:", err);
      let errorMessage = "Gagal menganalisa. Coba foto lain atau cek API Key Gemini lo.";
      if (err.message) {
        if (err.message.includes("API key not valid") || err.message.includes("401") || err.message.includes("API_KEY_INVALID")) {
          errorMessage = "API Key Gemini tidak valid. Silakan periksa kembali key Anda di file .env";
        } else if (err.message.includes("rate") || err.message.includes("429") || err.message.includes("Quota")) {
          errorMessage = "Rate limit / Quota Gemini terlampaui. Coba lagi nanti ya.";
        } else if (err.message.includes("too large")) {
          errorMessage = "Foto terlalu besar. Coba gunakan foto berukuran lebih kecil.";
        } else {
          errorMessage = err.message;
        }
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // --- LOGIC: GEMINI AI (TEXT ONLY) ---
  const generateExtraContent = async (type) => {
    if (!apiKey || !result) return;

    setExtraLoading(true);
    setExtraType(type);
    setExtraResult(null);

    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

      let prompt = "";
      if (type === 'lyrics') {
        prompt = `Based on this mood: "${result.mood}" and description: "${result.description}".
Create a short, catchy song chorus (4-6 lines) that represents this vibe.
Style: Indonesian Gen Z Slang mixed with English (Jaksel style).
Output ONLY the lyrics text. No intro/outro.`;
      } else if (type === 'roast') {
        prompt = `Based on this mood: "${result.mood}" and description: "${result.description}".
Give a short, savage but funny "Roast" (ledek) to this person.
Style: Indonesian Tongkrongan Slang. Make it spicy but fun.
Output ONLY the roast text.`;
      }

      const res = await model.generateContent(prompt);
      const response = await res.response;
      const text = response.text();

      setExtraResult(text || "");

    } catch (err) {
      console.error("Gemini Extra Error:", err);
      setExtraResult("Yah, AI-nya lagi bengong. Coba lagi gih.");
    } finally {
      setExtraLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-purple-200">
      <Navbar />

      <main>
        <HeroSection image={image} />
        <UploadSection
          image={image}
          loading={loading}
          error={error}
          setImage={setImage}
          setResult={setResult}
          fileInputRef={fileInputRef}
          handleFileChange={handleFileChange}
          analyzeImage={analyzeImage}
        />
        <ResultsSection
          result={result}
          extraLoading={extraLoading}
          extraType={extraType}
          extraResult={extraResult}
          generateExtraContent={generateExtraContent}
        />
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
