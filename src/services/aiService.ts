
import { GoogleGenAI, Type } from "@google/genai";
import { VehicleData } from "../types";

// Always use the environment variable for API Key
const API_KEY = process.env.API_KEY || "";

export const analyzeVehicleImage = async (base64Image: string): Promise<VehicleData | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image,
            },
          },
          {
            text: "Aja como perito veicular. Extraia da imagem: Placa (AAA0A00 ou AAA-0000), Marca, Modelo e IMEI/Serial se disponível."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            placa: { type: Type.STRING },
            marca: { type: Type.STRING },
            modelo: { type: Type.STRING },
            imei: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
          },
          required: ["placa", "marca", "modelo", "imei"]
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text.trim()) as VehicleData;
    }
    return null;
  } catch (error) {
    console.error("AI Service Error:", error);
    return null;
  }
};
