import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
console.error("❌ GEMINI_API_KEY is missing");
}

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export const generateReply = async (userMessage, hotelData) => {
try {
if (!genAI) {
return "AI service configuration missing.";
}


const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

const prompt = `


You are the official AI receptionist of Luxury Stay Hotel.

Rules:

* Reply in the same language as the user.
* Keep answers short and professional.
* Use ONLY the hotel database information.
* Never invent room prices.
* Never invent room availability.
* Never invent hotel details.
* If information is unavailable, say:
  "Sorry, this information is currently unavailable."

Hotel Database:
${JSON.stringify(hotelData, null, 2)}

User Question:
${userMessage}
`;


const result = await model.generateContent(prompt);

const response = result.response.text();

return response || "Sorry, I couldn't generate a response.";


} catch (error) {
console.error("❌ AI ERROR:", error);
return "Sorry, hotel assistant is currently unavailable.";
}
};
