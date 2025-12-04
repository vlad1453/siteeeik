import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateSubjectAdvice = async (subjectName: string): Promise<string> => {
  if (!apiKey) {
    return "API Key not configured. Please set process.env.API_KEY to use AI features.";
  }

  try {
    const prompt = `Ти досвідчений вчитель-ментор. Напиши коротке (максимум 3 речення), надихаюче пояснення для учня, чому варто купити і вивчати предмет "${subjectName}". Використовуй емодзі.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Не вдалося отримати пораду від ШІ.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Вибачте, ШІ зараз відпочиває (помилка з'єднання).";
  }
};