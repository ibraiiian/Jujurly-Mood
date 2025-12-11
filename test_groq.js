import Groq from "groq-sdk";

const API_KEY = process.env.GROQ_API_KEY || "YOUR_API_KEY_HERE";

async function test() {
    try {
        const groq = new Groq({ apiKey: API_KEY });

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "user",
                    content: "Say hello in Indonesian Gen Z slang"
                }
            ],
            model: "llama-3.3-70b-versatile",
            temperature: 0.7,
            max_tokens: 100
        });

        console.log("SUCCESS:", chatCompletion.choices[0]?.message?.content);
    } catch (error) {
        console.error("Error:", error.message);
    }
}

test();
