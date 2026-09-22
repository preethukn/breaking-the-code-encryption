import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

function getAIClient() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing. Please set it in your .env file.");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

export async function analyzePasswordSecurity(password: string) {
  try {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the security of the following password: "${password}". 
      Return a JSON object with:
      - strength: "weak" | "medium" | "strong"
      - score: number (0-10)
      - vulnerabilities: string[]
      - improvements: string[]
      `,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return null;
  }
}

export async function predictCipherVulnerability(cipherName: string, context: string) {
  try {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Predict the vulnerability of the ${cipherName} cipher in the following context: "${context}".
      Return a JSON object with:
      - riskLevel: "low" | "medium" | "high" | "critical"
      - commonAttacks: string[]
      - mitigation: string
      `,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return null;
  }
}

export async function recommendAlgorithm(useCase: string) {
  try {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Recommend the best cryptographic algorithm for this use case: "${useCase}".
      Return a JSON object with:
      - recommendedAlgorithm: string
      - reasoning: string
      - alternativeOptions: string[]
      `,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return null;
  }
}
