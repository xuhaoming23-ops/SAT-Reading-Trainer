import { GoogleGenAI, Content, Part } from "@google/genai";
import { SAT_READING_TRAINER_SYSTEM_INSTRUCTION } from '../constants';
import { Message, MessageSender } from "../types";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const convertMessageToContent = (message: Message): Content => {
    const parts: Part[] = [{ text: message.text }];

    // User messages can have images. AI responses won't.
    if (message.imageUrl && message.sender === MessageSender.USER) {
        // Extract base64 data and mime type from the data URL
        const [meta, data] = message.imageUrl.split(',');
        const mimeType = meta.match(/:(.*?);/)?.[1] ?? 'image/jpeg';
        
        parts.unshift({ // Add image before text
             inlineData: {
                data,
                mimeType,
            },
        });
    }

    return {
        role: message.sender === MessageSender.USER ? 'user' : 'model',
        parts,
    };
};


export const getAiResponse = async (history: Message[]): Promise<string> => {
    const model = ai.models['gemini-2.5-flash'];
    
    try {
        // Skip initial greeting message for history, as it's not part of the conversation
        const contents = history.slice(1).map(convertMessageToContent);

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: contents,
            config: {
                systemInstruction: SAT_READING_TRAINER_SYSTEM_INSTRUCTION,
                temperature: 0.7,
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error sending message to Gemini:", error);
        return "抱歉，我遇到一个问题，请再试一次。 (Sorry, I encountered an error. Please try again.)";
    }
};
