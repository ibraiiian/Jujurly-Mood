import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
    console.error("VITE_GEMINI_API_KEY belum diisi. Salin .env.example ke .env, isi key-nya, lalu jalankan: node --env-file=.env test_api_simple.js");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(API_KEY);

async function test() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const result = await model.generateContent("Hello");
        console.log("SUCCESS: gemini-pro");
    } catch (err) {
        console.log("FAILED: gemini-pro");
        console.log(err.message);
    }
}

test();
