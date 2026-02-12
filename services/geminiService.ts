
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Simple rate limiter state
const cooldowns: Record<string, number> = {
  optimize: 0,
  security: 0
};

const COOLDOWN_MS = 5000; // 5 secondes entre les appels du même type

// Optimisation du contenu du QR code via Gemini 3 Flash
export const optimizeQRContent = async (content: string, type: string): Promise<string> => {
  const now = Date.now();
  if (now - cooldowns.optimize < COOLDOWN_MS) {
    console.warn("Rate limit: Veuillez patienter avant d'optimiser à nouveau.");
    return content;
  }
  cooldowns.optimize = now;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Optimise le contenu suivant pour un code QR de type ${type}. Si c'est un long texte, résume-le. Si c'est une URL complexe, garde-la telle quelle mais assure-toi qu'elle est valide. Retourne uniquement le contenu optimisé final sans explication : ${content.substring(0, 1000)}`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text.trim();
  } catch (error) {
    console.error("Gemini Error:", error);
    return content;
  }
};

// Analyse de sécurité de l'URL via Gemini 3 Pro
export const checkUrlSecurity = async (url: string): Promise<{ status: 'safe' | 'warning' | 'danger', message: string }> => {
  if (!url || !url.startsWith('http')) {
    return { status: 'warning', message: 'URL non structurée ou non sécurisée (HTTP)' };
  }

  const now = Date.now();
  if (now - cooldowns.security < COOLDOWN_MS) {
    return { status: 'safe', message: 'Analyse en cache.' };
  }
  cooldowns.security = now;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Analyse la sécurité de cette URL : "${url.substring(0, 500)}". Recherche des signes de phishing, malware ou domaines suspects.`,
      config: {
        temperature: 0.1,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: {
              type: Type.STRING,
              description: "Évaluation de la sécurité : 'safe', 'warning', ou 'danger'.",
            },
            reason: {
              type: Type.STRING,
              description: "Courte explication en français de l'évaluation.",
            },
          },
          required: ["status", "reason"],
        }
      }
    });

    const result = JSON.parse(response.text.trim());
    return {
      status: result.status as 'safe' | 'warning' | 'danger',
      message: result.reason
    };
  } catch (error) {
    console.error("Security Check Error:", error);
    return { status: 'safe', message: 'Analyse indisponible.' };
  }
};
