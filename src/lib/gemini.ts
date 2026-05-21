import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.warn("GEMINI_API_KEY is not set. Some features will use mock data.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  fullContent: string;
  imageUrl: string;
  trustRate: number;
  verificationExplanation: string;
  timestamp: string;
  channel: string;
  country: string;
  sources: { title: string; url: string }[];
}

export async function generateNewsForChannel(channel: string, country: string): Promise<NewsArticle[]> {
  if (!apiKey) return getMockNews(channel, country);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate 10 realistic breaking news articles for the channel "${channel}" in "${country}". 
      Return as a JSON array of objects. 
      Each object must have: 
      - title (string)
      - description (string, short 1-2 lines)
      - fullContent (string, detailed multiline)
      - imageUrl (string, use a high-quality direct link to a relevant image from Unsplash. Example format: https://images.unsplash.com/photo-[ID]?w=800&q=80. Choose photo context based on the news topic.)
      - trustRate (number 0-100)
      - verificationExplanation (string, brief explanation of how AI verified this)
      - sources (array of objects with {title, url}, providing real or realistic references)
      
      Make the news feel current and relevant to that channel's style.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              fullContent: { type: Type.STRING },
              imageUrl: { type: Type.STRING },
              trustRate: { type: Type.NUMBER },
              verificationExplanation: { type: Type.STRING },
              sources: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    url: { type: Type.STRING }
                  }
                }
              }
            },
            required: ["title", "description", "fullContent", "imageUrl", "trustRate", "verificationExplanation", "sources"]
          }
        }
      }
    });

    const articles: any[] = JSON.parse(response.text);
    return articles.map((a, i) => ({
      ...a,
      id: `${channel}-${i}-${Date.now()}`,
      timestamp: new Date().toISOString(),
      channel,
      country
    }));
  } catch (error) {
    console.error("Gemini Error generating news:", error);
    return getMockNews(channel, country);
  }
}

export async function verifyContent(text: string): Promise<{
  description: string;
  trustRate: number;
  sources: { title: string; url: string }[];
}> {
  if (!apiKey) return getMockVerification();

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Verify the following news claim/content: "${text}". 
      Analyze its validity, check for potential misinformation, and provide a trust score.
      Respond in JSON format with:
      - description (detailed analysis string)
      - trustRate (number 0-100)
      - sources (array of objects with {title, url})
      
      VERY IMPORTANT: You MUST format the "description" string strictly in this structure, using newlines between each section:
      Insight: [Provide summary details on the claim's authenticity/sensationalism]
      Impact: [Provide potential social or economic impact of this claim/news]
      Recommended Action: [Provide actionable recommendations for viewers]
      Simulated Execution: [Provide step-by-step description of how this verification was simulated/executed]
      Result: [Final verdict or stance]`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            trustRate: { type: Type.NUMBER },
            sources: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  url: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error verifying content:", error);
    return getMockVerification();
  }
}

export async function verifyImage(base64Image: string): Promise<{
  description: string;
  trustRate: number;
  sources: { title: string; url: string }[];
}> {
  if (!apiKey) return getMockVerification();

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { text: `Analyze this image for news authenticity. Check for AI generation, manipulation, or known contexts. Provide analysis, trust rate, and potential reference sources.
        
        VERY IMPORTANT: You MUST format the "description" string strictly in this structure, using newlines between each section:
        Insight: [Provide summary details on the image's authenticity/sensationalism/AI manipulation]
        Impact: [Provide potential social or economic impact of this image/news]
        Recommended Action: [Provide actionable recommendations for viewers]
        Simulated Execution: [Provide step-by-step description of how this verification was simulated/executed]
        Result: [Final verdict or stance/authenticity classification]` },
        { inlineData: { data: base64Image.split(",")[1] || base64Image, mimeType: "image/jpeg" } }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING },
            trustRate: { type: Type.NUMBER },
            sources: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  url: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error verifying image:", error);
    return getMockVerification();
  }
}

function getMockNews(channel: string, country: string): NewsArticle[] {
  return Array.from({ length: 10 }).map((_, i) => ({
    id: `mock-${channel}-${i}`,
    title: `Breaking News: Major Development in ${channel} Coverage`,
    description: "A summary of a very important event that is happening right now in the world of news.",
    fullContent: "This is a detailed mock content because the AI service is currently unavailable or in demo mode. The situation continues to evolve rapidly as teams on the ground provide updates.",
    imageUrl: `https://images.unsplash.com/photo-1585829365234-781f8c42a225?w=800&q=80`,
    trustRate: 85,
    verificationExplanation: "Verified through cross-referencing multiple reputable sources in demo mode.",
    timestamp: new Date().toISOString(),
    channel,
    country,
    sources: [
      { title: "BBC World News", url: "https://www.bbc.com/news/world" },
      { title: "Reuters News Agency", url: "https://www.reuters.com" }
    ]
  }));
}

function getMockVerification() {
  return {
    description: `Insight: The content or image is verified under system demo parameters.
Impact: Minimal direct societal impact identified under test settings.
Recommended Action: Confirm with public standard databases or local news agencies during active periods.
Simulated Execution: System isolated validation check complete, indexing image metadata and claim syntax.
Result: Demo Verified`,
    trustRate: 70,
    sources: [
      { title: "Demo Source 1", url: "https://example.com" },
      { title: "Demo Source 2", url: "https://example.com" }
    ]
  };
}
