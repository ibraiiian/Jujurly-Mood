import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyCZVv7nS5MK6CFqZz3S1nz0KUPMaXuZ8jw";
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
