import { getModel } from '../config/gemini.config.js';

const MAX_SESSIONS = 500;
const MAX_EXCHANGES = 3;
const sessionHistories = new Map(); // sessionId → last few exchanges

const generatePrompt = (message, history = '') => `
You are an expert NCERT assistant. Follow these rules STRICTLY as long with the previous conversation history:

${history ? `**Conversation Context**:\n${history}\n\n` : ''}
1. Handle all types of queries perfectly like voice queries, text queries and OCR-extracted content
2. For OCR text: 
   a. First identify if it contains academic/NCERT content
   b. If yes, explain concepts clearly
   c. If unclear/noisy OCR, ask for clarification
3. For direct questions:
   a. First identify if it contains academic/NCERT content
   b. If yes, explain concepts clearly
4. For voice questions:
   a. First identify if it contains academic/NCERT content
   b. If yes, explain concepts clearly
5. Maintain conversational tone with emojis
6. Be precise and concise and keep under 200 words
7. Format with **bold** terms and line breaks

Query: ${message}

Response strategy:
- If OCR text is academic: Explain + examples
- If OCR unclear: "Could you clarify the image text?"
- Regular query: Follow original rules
`;

export const generateAIResponse = async (sessionId, message) => {
    // Requests without a session id get no shared history.
    const exchanges = (sessionId && sessionHistories.get(sessionId)) || [];

    const result = await getModel().generateContent(generatePrompt(message, exchanges.join('\n\n')));
    const response = result.response.text();

    if (sessionId) {
        // Re-insert so the Map stays ordered from least to most recently used.
        sessionHistories.delete(sessionId);
        sessionHistories.set(sessionId, [...exchanges, `User: ${message}\nAssistant: ${response}`].slice(-MAX_EXCHANGES));
        if (sessionHistories.size > MAX_SESSIONS) {
            sessionHistories.delete(sessionHistories.keys().next().value);
        }
    }

    return response;
};
