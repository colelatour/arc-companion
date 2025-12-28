
import { GoogleGenAI, Type } from "@google/genai";
import { RaiderProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getRaiderProfile = async (name: string): Promise<RaiderProfile> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a fictional Arc Raiders character profile for a raider named "${name}". 
      Include a tactical rank, a brief grit-filled bio (2 sentences), their signature gear, and their last known location in the game world.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            rank: { type: Type.STRING },
            bio: { type: Type.STRING },
            equipment: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            lastSeen: { type: Type.STRING }
          },
          required: ["name", "rank", "bio", "equipment", "lastSeen"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error generating raider profile:", error);
    return {
      name: name,
      rank: "Unknown",
      bio: "Communication lost. Data unavailable in the ARC databases.",
      equipment: ["Standard Issue Scavenger Rig"],
      lastSeen: "Sector 0 - The Perimeter"
    };
  }
};
