import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// 1. Find Matches Logic
export const findMatches = async (userMood: string, location: { lat: number, lng: number }): Promise<UserProfile[]> => {
  const model = "gemini-2.5-flash";
  
  const prompt = `
    The user is currently at latitude ${location.lat}, longitude ${location.lng}.
    The user entered this thought/question/mood: "${userMood}".
    
    The app is called "MakeSense" (一个问题). It connects people based on shared doubts, philosophical views, or emotional states.
    
    Generate 3 to 5 fictional "nearby" user profiles (within 0.1km to 20km).
    
    Requirements for profiles:
    1. If the user asked a question, some profiles should be discussing that same topic or offering a perspective.
    2. If the user expressed a mood, some profiles should be in a similar or complementary state.
    3. Include at least one "CIRCLE" type profile which represents a group discussion about the topic.
    4. The "moodText" should be poetic, thoughtful, or raw.
    5. The "name" should be abstract and minimalist (e.g. "Observer", "K.", "User 902").
    
    Return a JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING, description: "Minimalist abstract name" },
              moodText: { type: Type.STRING, description: "Their thought/question/view. Max 2 sentences." },
              distance: { type: Type.NUMBER, description: "Distance in km, max 20" },
              timestamp: { type: Type.STRING, description: "e.g., '2 mins ago'" },
              compatibility: { type: Type.NUMBER, description: "Match percentage 0-100" },
              type: { type: Type.STRING, enum: ["1v1", "CIRCLE"] }
            },
            required: ["id", "name", "moodText", "distance", "timestamp", "compatibility", "type"]
          }
        }
      }
    });

    const jsonText = response.text || "[]";
    const profiles: any[] = JSON.parse(jsonText);
    
    // Return profiles without adding colors
    return profiles;

  } catch (error) {
    console.error("Error generating matches:", error);
    // Fallback data if API fails
    return [
      {
        id: "1",
        name: "User 402",
        moodText: "I've been wondering the exact same thing. It doesn't add up.",
        distance: 2.3,
        timestamp: "5 mins ago",
        compatibility: 95,
        type: "1v1",
        avatarColor: "" 
      },
      {
        id: "2",
        name: "Discussion Circle",
        moodText: "Analyzing the root cause of this feeling.",
        distance: 5.1,
        timestamp: "Active now",
        compatibility: 88,
        type: "CIRCLE",
        avatarColor: ""
      }
    ];
  }
};

// 2. Chat Simulation
export const generateChatReply = async (
  history: { role: string, text: string }[],
  partnerProfile: UserProfile
): Promise<string> => {
  const model = "gemini-2.5-flash";

  const conversation = history.map(h => `${h.role === 'user' ? 'Me' : partnerProfile.name}: ${h.text}`).join('\n');

  const prompt = `
    You are roleplaying as "${partnerProfile.name}".
    Your original post/thought was: "${partnerProfile.moodText}".
    
    You are in a chat app called "MakeSense". 
    You matched with a user because of shared resonance in thoughts or feelings.
    
    Conversation History:
    ${conversation}
    
    Instructions:
    - Keep responses short, lowercase, minimalist, and authentic.
    - Don't use emojis unless necessary.
    - Be enigmatic but kind.
    
    ${partnerProfile.name}:
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "...";
  } catch (error) {
    console.error("Error generating chat:", error);
    return "signal lost...";
  }
};