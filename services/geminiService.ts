import { GoogleGenAI } from "@google/genai";
import { Source, SearchResult, GroundingChunk } from '../types';

const getApiKey = (): string => {
  const key = process.env.API_KEY;
  if (!key) {
    console.error("API_KEY is missing from environment variables.");
    throw new Error("API configuration error. Please check your settings.");
  }
  return key;
};

export const performSearch = async (query: string): Promise<SearchResult> => {
  try {
    const ai = new GoogleGenAI({ apiKey: getApiKey() });

    // Using gemini-2.5-flash for speed and efficiency with search
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `You are Lumina, a world-class AI search engine. 
        Your goal is to provide accurate, comprehensive, and well-structured answers based strictly on the search results provided.
        - Structure your answer with clear headings and bullet points where appropriate.
        - Do not explicitly mention "according to the search results" repeatedly; just state the facts.
        - If the query is about coding, provide code snippets.
        - Always look for the most recent information.
        - Format your response in Markdown.`,
      },
    });

    const text = response.text || "No information found.";
    
    // Extract Grounding Metadata (Sources)
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] || [];
    
    const sources: Source[] = groundingChunks
      .filter(chunk => chunk.web?.uri && chunk.web?.title)
      .map(chunk => {
        const url = chunk.web!.uri!;
        let domain = '';
        try {
          domain = new URL(url).hostname.replace('www.', '');
        } catch (e) {
          domain = 'web';
        }
        return {
          title: chunk.web!.title!,
          url: url,
          domain: domain
        };
      });

    // Remove duplicates based on URL
    const uniqueSources = Array.from(new Map(sources.map(item => [item.url, item])).values());

    return {
      query,
      answer: text,
      sources: uniqueSources,
      relatedQuestions: [], // Could implement a second call or prompt engineering to get these
      timestamp: Date.now()
    };

  } catch (error: any) {
    console.error("Gemini Search Error:", error);
    throw new Error(error.message || "Failed to perform search.");
  }
};