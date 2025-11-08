
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

/**
 * Analyzes a token chart image.
 * @param base64Image The base64 encoded image string.
 * @returns The text analysis from the model.
 */
export const analyzeTokenImage = async (base64Image: string): Promise<string> => {
  const imagePart = {
    inlineData: {
      mimeType: 'image/png',
      data: base64Image,
    },
  };
  const textPart = {
    text: "Analyze this dexscreener token chart image. Based ONLY on the visual information like price action, volume, and any visible indicators, provide a concise analysis of whether it might be a good or bad moment to consider entering a position. Discuss potential risks and bullish/bearish signs visible in the chart. Start your analysis with a clear verdict: 'Bullish Outlook', 'Bearish Outlook', or 'Neutral/Consolidating'. THIS IS NOT FINANCIAL ADVICE.",
  };
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
    });
    return response.text;
  } catch (error) {
    console.error("Error analyzing token image:", error);
    return "Failed to analyze image. Please try again.";
  }
};

/**
 * Generates an image for a Bitcoin report.
 * @param prompt The prompt for image generation.
 * @returns The base64 encoded image string.
 */
export const generateBitcoinReportImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    throw new Error("No image generated");
  } catch (error) {
    console.error("Error generating Bitcoin report image:", error);
    return ""; // Return an empty string or a placeholder URL
  }
};


/**
 * Gets a detailed analysis for a complex query using Thinking Mode.
 * @param prompt The user's complex query.
 * @returns The detailed text analysis.
 */
export const getComplexAnalysis = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: `User query: "${prompt}". Provide a comprehensive and detailed analysis. Structure your response clearly.`,
      config: {
        thinkingConfig: { thinkingBudget: 32768 }
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error getting complex analysis:", error);
    return "Failed to get analysis. Please try again.";
  }
};

/**
 * Gets a quick, low-latency response.
 * @param prompt The user's query.
 * @returns The quick text response.
 */
export const getQuickResponse = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-lite',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error getting quick response:", error);
        return "Failed to get response. Please try again.";
    }
};
