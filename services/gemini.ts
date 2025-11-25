import { GoogleGenAI } from "@google/genai";
import { SingerData, SearchResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function searchSinger(singerName: string): Promise<SearchResult> {
  const model = "gemini-2.5-flash";
  
  const prompt = `
    Actúa como un experto musical y asistente de búsqueda inteligente. 
    Busca información actual y verificada sobre el artista musical "${singerName}" utilizando Google Search.

    TU TAREA:
    Generar un perfil informativo en texto del artista.
    
    INFORMACIÓN REQUERIDA (En Español):
    1. Biografía: Atractiva y concisa (máximo 3 oraciones).
    2. Top 5 Canciones: Sus éxitos más grandes globalmente.
    3. Trabajos Recientes: Sus 3 últimos singles o álbumes lanzados.

    Devuelve ESTRICTAMENTE un objeto JSON con este formato:
    {
      "name": "Nombre Artístico Oficial",
      "bio": "Texto de la biografía en español...",
      "topSongs": ["Canción 1", "Canción 2", ...],
      "recentWorks": ["Álbum/Single 1", "Álbum/Single 2", ...]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    
    // Extract JSON from code block or raw text
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```\n([\s\S]*?)\n```/);
    let data: SingerData | null = null;

    if (jsonMatch && jsonMatch[1]) {
      try {
        data = JSON.parse(jsonMatch[1]);
      } catch (e) {
        console.error("Failed to parse JSON from Gemini response", e);
      }
    } else {
        try {
            // Attempt to clean and parse raw text
            const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
            if (cleanText.startsWith('{')) {
                data = JSON.parse(cleanText);
            }
        } catch(e) {
            console.error("Failed to parse raw text as JSON", e);
        }
    }

    if (!data) {
        throw new Error("No se pudo obtener la información del artista.");
    }

    // Extract grounding metadata for attribution
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = groundingChunks
      .map((chunk: any) => chunk.web ? { uri: chunk.web.uri, title: chunk.web.title } : null)
      .filter((source: any) => source !== null);

    // Filter unique sources by URI
    const uniqueSources = Array.from(new Map(sources.map((item: any) => [item.uri, item])).values()) as { uri: string; title: string }[];

    return {
      data,
      sources: uniqueSources
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}