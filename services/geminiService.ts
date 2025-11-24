import { GoogleGenAI, Type } from "@google/genai";
import { SaaSIdea, DifficultyLevel, MarketSize } from "../types";

// Initialize Gemini client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTrendingSaaSIdeas = async (keyword?: string): Promise<SaaSIdea[]> => {
  const model = "gemini-2.5-flash";

  let promptContext = "";
  if (keyword && keyword.trim() !== "") {
    promptContext = `IMPORTANT: All ideas MUST be strictly related to the keyword/industry: "${keyword}".`;
  } else {
    promptContext = "Focus on productivity, automation, privacy, or health.";
  }

  const prompt = `
    Generate 10 trending SaaS application ideas for the year 2025.
    
    ${promptContext}

    Constraints:
    1. Focus on "Mass Market" appeal (needed by almost every user or small business).
    2. Must be "White Label" friendly (designed to be resold by agencies).
    3. NO complex API requirements for the END USER (Plug and play).
    
    For each idea, provide a detailed analysis including a specific strategy on how to white-label it.
    Return the response as a valid JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              tagline: { type: Type.STRING },
              description: { type: Type.STRING },
              targetAudience: { type: Type.STRING },
              whiteLabelStrategy: { type: Type.STRING },
              keyFeatures: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              techStackRecommendation: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              metrics: {
                type: Type.OBJECT,
                properties: {
                  developmentCost: { type: Type.NUMBER, description: "Scale 1-10" },
                  marketingEffort: { type: Type.NUMBER, description: "Scale 1-10" },
                  monthlyRecurringRevenuePotential: { type: Type.NUMBER, description: "Scale 1-10" }
                }
              },
              marketSize: { type: Type.STRING, enum: ["Niche", "Growing", "Massive"] },
              difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] }
            }
          }
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      // Ensure IDs are unique if the model doesn't generate them perfectly
      return data.map((item: any, index: number) => ({
        ...item,
        id: item.id || `idea-${index}-${Date.now()}`
      }));
    }
    return [];
  } catch (error) {
    console.error("Error generating SaaS ideas:", error);
    throw error;
  }
};