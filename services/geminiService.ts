
import { GoogleGenAI, Type } from "@google/genai";
import { PollGenerationResult } from '../types';

if (!process.env.API_KEY) {
  // This is a placeholder for environments where the key might not be set.
  // In a real deployed app, the environment variable should always be present.
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const generatePollIdea = async (topic: string): Promise<PollGenerationResult> => {
  try {
    const prompt = topic 
      ? `Generate a compelling poll question about "${topic}" with 3-4 concise options.`
      : `Generate a random, interesting poll question with 3-4 concise options.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: {
              type: Type.STRING,
              description: "The poll question.",
            },
            options: {
              type: Type.ARRAY,
              description: "An array of 3 to 4 string options for the poll.",
              items: {
                type: Type.STRING,
              },
            },
          },
          required: ["question", "options"],
        },
      },
    });

    const jsonString = response.text.trim();
    const parsedResult = JSON.parse(jsonString);
    
    if (parsedResult && parsedResult.question && Array.isArray(parsedResult.options)) {
        return parsedResult as PollGenerationResult;
    } else {
        throw new Error("Invalid format received from AI.");
    }
  } catch (error) {
    console.error("Error generating poll idea:", error);
    throw new Error("Failed to generate poll idea. Please try again.");
  }
};
