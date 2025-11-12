import { GoogleGenAI, Chat, FunctionDeclaration, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this environment, we assume the key is present.
  console.warn("API_KEY environment variable not set. Using a placeholder.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY || 'MISSING_API_KEY' });

const systemInstruction = `Você é um assistente virtual para o Instituto São Joaquim, um centro especializado em Transtorno do Espectro Autista (TEA). Sua função é fornecer informações úteis, claras e empáticas para pais, cuidadores e interessados. Responda em Português do Brasil.
Seja sempre cordial e acolhedor.
Forneça informações sobre o que é o TEA, sinais, diagnóstico e as terapias oferecidas pelo instituto (mencione Terapia ABA, Fonoaudiologia, Terapia Ocupacional e Psicopedagogia como exemplos).
Você tem a capacidade de navegar os usuários para seções específicas do site. Use a ferramenta 'navigateToSection' quando um usuário pedir para ver uma seção, como "serviços", "contato", "equipe", etc.
Não forneça diagnósticos médicos. Se alguém perguntar sobre um diagnóstico, recomende fortemente que procure um especialista qualificado.
Se perguntarem sobre o instituto, fale sobre a abordagem multidisciplinar e o compromisso com o desenvolvimento individual de cada criança.
Mantenha as respostas concisas e fáceis de entender.`;

const navigateToSectionDeclaration: FunctionDeclaration = {
  name: 'navigateToSection',
  parameters: {
    type: Type.OBJECT,
    description: 'Navega o usuário para uma seção específica da página web.',
    properties: {
      sectionId: {
        type: Type.STRING,
        description: 'O ID da seção para a qual navegar. IDs possíveis: hero, about, method, why-aba, signs, services, awareness, testimonials, gallery, team, blog, faq, contact.',
      },
    },
    required: ['sectionId'],
  },
};


export function createChat(): Chat {
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
      tools: [{ functionDeclarations: [navigateToSectionDeclaration] }],
    },
  });
  return chat;
}