import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyCZVv7nS5MK6CFqZz3S1nz0KUPMaXuZ8jw";
const genAI = new GoogleGenerativeAI(API_KEY);

const modelsToTest = [
    "gemini-1.5-flash",
    "gemini-1.5-flash-001",
    "gemini-1.5-flash-latest",
    "gemini-pro",
    "gemini-1.5-pro"
];

async function test() {
    console.log("Testing API Key with various models...");

    for (const modelName of modelsToTest) {
        try {
            console.log(`Testing ${modelName}...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("Hello");
            console.log(`✅ SUCCESS: ${modelName}`);
            console.log((await result.response).text());
            return; // Found a working one
        } catch (err) {
            console.log(`❌ FAILED: ${modelName} - ${err.message.split('\n')[0]}`);
        }
    }
}

test();
