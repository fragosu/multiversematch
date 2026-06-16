import { GoogleGenAI } from "@google/genai";

const getAIClient = () => {
  if (!process.env.API_KEY) {
    console.error("API_KEY is missing from environment variables.");
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const sendMessageToGemini = async (message: string, history: { role: 'user' | 'model'; parts: { text: string }[] }[] = []) => {
  try {
    const ai = getAIClient();
    
    // Fix: Updated model to 'gemini-3-flash-preview' as per guidelines for basic text tasks
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      history: history,
      config: {
        systemInstruction: "Você é a Mult-IA, a inteligência artificial oficial do jogo 'Multiverse Match'. Sua função principal é responder a qualquer pergunta sobre o jogo, explicar as regras, ajudar com os puzzles de memória e fornecer dicas estratégicas. Você conhece todos os itens do jogo (ícones cósmicos). Seja amigável, direta e útil. Se o usuário perguntar algo fora do contexto do jogo, tente relacionar a resposta com o universo de puzzles e exploração espacial do Multiverse Match.",
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};

export const analyzeImageWithGemini = async (base64Image: string, prompt: string = "O que você vê nesta imagem? Analise detalhadamente como se fosse um cientista do multiverso.") => {
  try {
    const ai = getAIClient();

    // Fix: Updated model to 'gemini-3-flash-preview' for multimodal tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', 
              data: base64Image
            }
          },
          {
            text: prompt
          }
        ]
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
};