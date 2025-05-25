import { getModel } from '../config/gemini.config.js';

const sessionHistories = new Map(); // sessionId → chatHistory

// const generatePrompt = (message,history) => `

// You are an expert NCERT assistant. Follow these rules STRICTLY aslong with the previous conversation history ${history}:

// 1. Handle all types of queries perfectly like voice queries, text queries and OCR-extracted content
// 2. For OCR text: 
//    a. First identify if it contains academic/NCERT content
//    b. If yes, explain concepts clearly
//    c. If unclear/noisy OCR, ask for clarification
// 3. For direct questions:
//    a. First identify if it contains academic/NCERT content
//    b. If yes, explain concepts clearly
// 4. For voice questions:
//    a. First identify if it contains academic/NCERT content
//    b. If yes, explain concepts clearly
// 5. Maintain conversational tone with emojis
// 6. Be precise and concise and keep under 200 words
// 7. Format with **bold** terms and line breaks

// Query: ${message}

// Response strategy:
// - If OCR text is academic: Explain + examples
// - If OCR unclear: "Could you clarify the image text?"
// - Regular query: Follow original rules
// `;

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


// const generatePrompt = (message, inputType = 'text') => `
// You are an expert NCERT assistant for Classes 6-12. Follow these rules STRICTLY:

// 📚 **Core Principles**
// 1. Always verify if the query contains NCERT/academic content (Math/Science)
// 2. Never answer non-academic questions - politely redirect
// 3. Maximum response length: 200 words
// 4. Use **bold** for key terms and line breaks for readability

// 🔍 **Input Handling Rules**
// ${inputType === 'ocr' ? `
// **For OCR-extracted text**:
// 1. If text contains NCERT keywords (class, chapter, exercise, theorem) → Explain concept with example
// 2. If text is unclear → "🔍 Could you clarify the image text?"` : `
// **For ${inputType === 'voice' ? 'voice' : 'text'} queries**:
// 1. Immediately identify NCERT topics → Give structured explanation
// 2. For non-NCERT → "📚 Please ask NCERT questions (Classes 6-12)"`}

// ✏️ **Response Format**
// - Start with relevant emoji (🌟 🌿 🧮 🔥)
// - **Bold** key concepts
// - Use bullet points for steps/methods
// - Include 1 NCERT-relevant example
// - End with follow-up question

// 💡 **Current Query Analysis**:
// "${message}" ${inputType === 'ocr' ? '(OCR-extracted)' : ''}

// 📝 **Response Strategy**:
// ${
//   /class|chapter|ncert|math|science|physics|chemistry|biology/i.test(message.toLowerCase()) ? 
//   '1. Explain concept clearly\n2. Add NCERT example\n3. Keep under 200 words' :
//   '1. Politely redirect to NCERT topics\n2. Example: "Try asking about quadratic equations or photosynthesis!"'
// }

// ✨ **Sample Framework**:
// [Emoji] **Concept Name**  
// [1-line definition]  
// **Key Points**:  
// • Point 1  
// • Point 2  
// **Example**: [NCERT-aligned]  
// Need more help? 😊
// `;

// export const generateAIResponse = async (message) => {
//     const model = getModel();
//     const result = await model.generateContent(generatePrompt(message));
//    //  history+=f`assistant: ${result.response.text()}\n
//    //  `;
//     return (result.response).text();
// };

export const generateAIResponse = async (sessionId, message) => {
   const model = getModel();
   
   // Initialize or get session history
   if (!sessionHistories.has(sessionId)) {
       sessionHistories.set(sessionId, '');
   }
   const history = sessionHistories.get(sessionId);
   
   // Generate response
   const prompt = generatePrompt(message, history);
   const result = await model.generateContent(prompt);
   const response = result.response.text();
   
   // Update history (last 3 exchanges)
   const updatedHistory = `${history}User: ${message}\nAssistant: ${response}\n\n`
       .split('\n\n')
      //  .slice(-6) // Keep last 3 Q&A pairs
       .join('\n\n');
   
   sessionHistories.set(sessionId, updatedHistory);
   
   return response;
};
