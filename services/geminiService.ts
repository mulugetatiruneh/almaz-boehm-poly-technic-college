
import { GoogleGenAI } from "@google/genai";
import { DEPARTMENTS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the "AB Poly Assistant", an AI helper for AB Polytechnic College (abpolytech.edu.et). 
Your goal is to help prospective and current students with information about the college.

College Info:
- Official Name: AB Polytechnic College.
- Domain: abpolytech.edu.et.
- Location: Bahir Dar, Ethiopia.
- Mission: Providing quality TVET (Technical and Vocational Education and Training) to foster industrial growth.
- Departments: ${DEPARTMENTS.map(d => `${d.name} (Courses: ${d.courses.join(', ')})`).join('; ')}.

Guidelines:
- Be professional, welcoming, and helpful.
- If you don't know an answer, suggest the user contact the registrar's office at info@abpolytech.edu.et or registrar@abpolytech.edu.et.
- Keep responses concise and formatted for a chat interface.
`;

export const getAssistantResponse = async (userPrompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userPrompt }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't process that. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The assistant is currently unavailable. Please contact the college office directly at info@abpolytech.edu.et.";
  }
};