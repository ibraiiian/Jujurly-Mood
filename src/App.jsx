import React, { useState, useRef } from 'react';
import Groq from "groq-sdk";

import Navbar from './components/Navbar';
// APIKeyModal tidak diperlukan - API key sudah di-hardcode
import HeroSection from './components/HeroSection';
import UploadSection from './components/UploadSection';
import ResultsSection from './components/ResultsSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

// --- CONFIGURATION ---
// Mengambil API Key dari environment variable (file .env)
const DEFAULT_GROQ_KEY = import.meta.env.VITE_GROQ_API_KEY;

const App = () => {
  const apiKey = DEFAULT_GROQ_KEY;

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

  // --- LOGIC: GROQ AI (VISION) ---
  const analyzeImage = async () => {

    setLoading(true);
    setError("");
    setExtraResult(null);

    try {
      const groq = new Groq({
        apiKey: apiKey,
        dangerouslyAllowBrowser: true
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

      // Check image size (max 4MB for base64)
      const imageSizeBytes = (base64Data.length * 3) / 4;
      console.log("Image size (bytes):", imageSizeBytes);
      if (imageSizeBytes > 4 * 1024 * 1024) {
        throw new Error("Image too large. Max 4MB for base64 images.");
      }

      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: prompt
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:${mimeType};base64,${base64Data}`
                }
              }
            ]
          }
        ],
        model: "meta-llama/llama-4-scout-17b-16e-instruct",
        temperature: 0.7,
        max_tokens: 1024
      });

      console.log("Groq response:", chatCompletion);
      let text = chatCompletion.choices[0]?.message?.content || "";

      // Cleanup JSON string if AI adds markdown code blocks
      text = text.replace(/```json/g, "").replace(/```/g, "").trim();

      const data = JSON.parse(text);
      setResult(data);
    } catch (err) {
      console.error("Groq Error Details:", err);
      let errorMessage = "Gagal menganalisa. Coba foto lain atau cek API Key lo.";
      if (err.message) {
        if (err.message.includes("401") || err.message.includes("Unauthorized")) {
          errorMessage = "API Key error. Cek lagi key-nya bener gak.";
        } else if (err.message.includes("rate") || err.message.includes("limit")) {
          errorMessage = "Rate limit exceeded. Coba lagi nanti ya.";
        } else if (err.message.includes("too large") || err.message.includes("4MB")) {
          errorMessage = "Foto terlalu gede. Coba resize dulu jadi lebih kecil.";
        } else if (err.message.includes("model")) {
          errorMessage = "Model error: " + err.message.substring(0, 100);
        }
      }
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // --- LOGIC: GROQ AI (TEXT ONLY) ---
  const generateExtraContent = async (type) => {
    if (!apiKey || !result) return;

    setExtraLoading(true);
    setExtraType(type);
    setExtraResult(null);

    try {
      const groq = new Groq({
        apiKey: apiKey,
        dangerouslyAllowBrowser: true
      });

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

      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        model: "llama-3.3-70b-versatile",
        temperature: 0.8,
        max_tokens: 512
      });

      setExtraResult(chatCompletion.choices[0]?.message?.content || "");

    } catch (err) {
      console.error(err);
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
