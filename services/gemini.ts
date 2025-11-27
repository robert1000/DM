import { GoogleGenAI, Type } from "@google/genai";
import { PosterData, PosterTheme } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePosterCopy = async (topic: string, theme: PosterTheme): Promise<Partial<PosterData>> => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Generate content for a course recruitment poster about "${topic}". The style should be ${theme}. Output must be in Traditional Chinese (Taiwan) language.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "A catchy, short headline for the course in Traditional Chinese" },
          subtitle: { type: Type.STRING, description: "A compelling subtitle or value proposition in Traditional Chinese" },
          instructor: { type: Type.STRING, description: "A placeholder name for an expert instructor in Traditional Chinese" },
          date: { type: Type.STRING, description: "A realistic placeholder date range in Traditional Chinese" },
          location: { type: Type.STRING, description: "Online or a physical location placeholder in Traditional Chinese" },
          features: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of 3-4 key learning outcomes or curriculum highlights in Traditional Chinese"
          },
          targetAudience: { type: Type.STRING, description: "Who is this course for? in Traditional Chinese" },
          cta: { type: Type.STRING, description: "Call to Action text (e.g., Scan to Register) in Traditional Chinese" }
        },
        required: ["title", "subtitle", "features", "cta"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No text returned from Gemini");
  
  return JSON.parse(text) as Partial<PosterData>;
};

export const generatePosterImage = async (topic: string, theme: PosterTheme): Promise<string> => {
  let prompt = `A professional background image for a course poster about "${topic}". The image must be CLEAN, with NO TEXT, NO WRITING, NO CHARACTERS, NO TYPOGRAPHY, and NO WATERMARKS. It should serve as a backdrop for text overlay. `;
  
  switch (theme) {
    case PosterTheme.CYBERPUNK:
      prompt += "Cyberpunk style, neon lights, futuristic city, dark background, high contrast, digital art, 8k resolution, negative space for text.";
      break;
    case PosterTheme.MINIMALIST:
      prompt += "Minimalist style, clean geometric shapes, soft pastel colors, plenty of open negative space, swiss design, high quality.";
      break;
    case PosterTheme.CORPORATE:
      prompt += "Corporate tech style, blue and white color scheme, abstract network nodes, professional, sleek, reliable, subtle textures.";
      break;
    case PosterTheme.ACADEMIC:
      prompt += "Academic style, library texture overlay, wisdom, books, subtle classic patterns, sophisticated, warm lighting, scholarly atmosphere.";
      break;
    case PosterTheme.ELEGANT:
      prompt += "Elegant beauty industry style, soft rose gold and cream colors, marble texture, silk fabric, cosmetics aesthetic, luxury, clean, high fashion.";
      break;
    case PosterTheme.CREATIVE:
      prompt += "Creative pop art style, vibrant colors, bold geometric shapes, artistic, dynamic composition, energetic, modern design.";
      break;
    default:
      prompt += "Abstract digital art, high tech, futuristic, clean composition.";
  }

  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
      config: {
        numberOfImages: 1,
        aspectRatio: '3:4',
        outputMimeType: 'image/jpeg',
      },
    });

    const base64ImageBytes = response.generatedImages?.[0]?.image?.imageBytes;
    if (!base64ImageBytes) {
      // Fallback or error handling
      throw new Error("Failed to generate image bytes");
    }
    return `data:image/jpeg;base64,${base64ImageBytes}`;
  } catch (e) {
    console.error("Imagen generation failed, trying fallback model or throwing error", e);
    throw e;
  }
};