
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateSmartObservations = async (productType: string): Promise<string[]> => {
  if (!process.env.API_KEY) return ["Produto personalizado sob medida", "Após aprovação do orçamento e confirmação do pagamento, a produção será iniciada"];

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Sugira 3 observações técnicas profissionais para um orçamento de adesivo do tipo: "${productType}". Retorne apenas um array JSON de strings.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error generating observations:", error);
    return ["Produto personalizado sob medida", "Início da produção após confirmação de pagamento"];
  }
};
