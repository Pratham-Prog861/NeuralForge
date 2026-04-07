import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

// Ensure GEMINI_API_KEY is set in your .env file
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const evaluateAnswer = async (question, answer) => {
    try {
        const prompt = `You are a strict and fair teacher.

Evaluate the student's answer based on the given question.

Question:
${question}

Student Answer:
${answer}

Instructions:
- Give a score between 0 and 100
- Be strict but reasonable
- Consider correctness, clarity, and completeness
- Provide short feedback (2-3 lines)

Respond ONLY in JSON format:
{
  "score": number,
  "feedback": "text"
}`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
            }
        });

        // Ensure we handle markdown code blocks if the AI accidentally adds them
        let jsonText = response.text;
        if (jsonText.startsWith('```json')) {
            jsonText = jsonText.replace(/^```json\n/, '').replace(/\n```$/, '');
        }

        const result = JSON.parse(jsonText);

        // Validate score
        if (typeof result.score !== 'number' || result.score < 0 || result.score > 100) {
            throw new Error("Invalid score received from Gemini");
        }

        return {
            score: result.score,
            feedback: result.feedback || "No feedback provided."
        };
    } catch (error) {
        console.error("AI Evaluation error:", error);
        throw error;
    }
};
