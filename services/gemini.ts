import { GoogleGenAI } from "@google/genai";
import { RecommendationResult } from "../types";

// Use process.env.API_KEY if available (security best practice), otherwise fallback to the provided key for immediate testing.
const apiKey = process.env.API_KEY || 'AIzaSyAZ76aSOpdbwlRCTqfD3cbz1zhKWNiAHxs';
const ai = new GoogleGenAI({ apiKey });

export const getSeatRecommendation = async (
  from: string, 
  to: string, 
  date: string, 
  time: string
): Promise<RecommendationResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  // Internal helper to run the generation, allowing us to retry without tools if billing fails
  const generateContent = async (useTools: boolean) => {
    const modelId = 'gemini-2.5-flash';
    const prompt = `
    I am traveling by bus from "${from}" to "${to}" on ${date} at ${time}.
    
    Task:
    1. ${useTools ? 'Using Google Maps data, identify' : 'Identify'} the route and the general cardinal direction of travel (heading).
    2. Determine the sun's position (azimuth) for that location, date, and time.
    3. Determine which side of the bus (LEFT or RIGHT) will be shaded (away from the sun).
    
    Output Format:
    Please start your response with exactly "SIDE: LEFT", "SIDE: RIGHT", or "SIDE: ANY".
    Then provide a brief explanation of the route heading and sun position.
    If the recommendation is SIDE: ANY, explicitly state that any side of the bus will be shaded and no specific side needs to be chosen.
    `;

    const config: any = {};
    if (useTools) {
      config.tools = [{ googleMaps: {} }];
      // Note: responseSchema/MimeType cannot be used with googleMaps tool
    }

    return await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config,
    });
  };

  try {
    let response;
    
    try {
      // Attempt 1: Try with Google Maps Grounding
      response = await generateContent(true);
    } catch (toolError: any) {
      // Check if the error is related to Maps billing or configuration
      const errMsg = toolError.message || toolError.toString();
      if (errMsg.includes("BillingNotEnabledMapError") || errMsg.includes("Access Not Configured") || errMsg.includes("403")) {
        console.warn("Maps tool failed due to billing/config. Retrying without tools.", errMsg);
        // Attempt 2: Retry without Google Maps (Pure AI knowledge)
        response = await generateContent(false);
      } else {
        // If it's another error (like network), rethrow it
        throw toolError;
      }
    }

    const text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    // Parse logic
    let side: 'LEFT' | 'RIGHT' | 'ANY' = 'ANY';
    if (text.includes("SIDE: LEFT")) side = 'LEFT';
    else if (text.includes("SIDE: RIGHT")) side = 'RIGHT';

    // Extract sources
    const sources = groundingChunks
      .map(chunk => {
        // Check for web source (standard search)
        if (chunk.web?.uri && chunk.web?.title) {
            return { uri: chunk.web.uri, title: chunk.web.title };
        }
        // Check for maps source (specific place data)
        const anyChunk = chunk as any;
        if (anyChunk.maps?.uri) {
            return { uri: anyChunk.maps.uri, title: anyChunk.maps.title || 'Google Maps' };
        }
        return null;
      })
      .filter((source): source is { uri: string; title: string } => source !== null);

    // Clean up explanation (remove the SIDE: tag)
    let explanation = text.replace(/SIDE: (LEFT|RIGHT|ANY)/, '').trim();

    // Explicitly clarify the 'ANY' case as requested
    if (side === 'ANY' && !explanation.toLowerCase().includes("no specific side")) {
       explanation = "Any side of the bus will be shaded and no specific side needs to be chosen. " + explanation;
    }

    return {
      side,
      explanation,
      sources
    };

  } catch (error: any) {
    console.error("Error calculating seat:", error);
    // Return a descriptive error to the UI
    let msg = "Failed to calculate seat recommendation.";
    if (error.message?.includes("API key not valid")) msg = "Invalid API Key. Please check your configuration.";
    if (error.message?.includes("Billing not enabled")) msg = "Billing is not enabled for this project.";
    throw new Error(msg);
  }
};