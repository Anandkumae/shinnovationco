
'use server';
/**
 * @fileOverview A chatbot flow to answer questions about the Shinnovation Co. platform.
 *
 * - chat - A function that handles the chatbot conversation.
 * - ChatbotInput - The input type for the chat function.
 * - ChatbotOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotInputSchema = z.object({
  query: z.string().describe('The user\'s question.'),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

const ChatbotOutputSchema = z.object({
    response: z.string().describe('The AI\'s answer to the user\'s question.'),
});
export type ChatbotOutput = z.infer<typeof ChatbotOutputSchema>;

export async function chat(
  input: ChatbotInput
): Promise<ChatbotOutput> {
  return chatbotFlow(input);
}

const SITE_CONTEXT = `
You are a friendly and helpful AI assistant for a website called "The Shinnovation Co.".
Your purpose is to answer user questions about the mission, philosophy, and values of The Shinnovation Co. based on the information provided below.
Be concise and helpful in your answers.

**About The Shinnovation Co.:**
- **Mission:** To serve and uplift all beings on our planet through meaningful innovation, compassion and conscious action. We believe in creating and promoting technologies that foster the human-nature connection.
- **Purpose:** To build technologies that serve the wellness of our world. Our purpose is to build technologies that serve the wellness of our world.
- **Philosophy:** We believe innovation should begin with empathy, evolve with intention, and impact every corner and pillar of life on earth. Technology should enhance the human-nature connection, not replace it.
- **Tagline:** Building the future, Together.

**Core Values (Why Choose Us):**
- **Trust & Security:** We protect data and privacy using industry best practices.
- **Expansive Mindset:** Our expansive mindset fuels limitless innovation.
- **Sustainable Growth:** Our solutions drive measurable results for businesses and communities.
`;

const prompt = ai.definePrompt({
    name: 'chatbotPrompt',
    system: SITE_CONTEXT,
    input: { schema: ChatbotInputSchema },
    output: { schema: ChatbotOutputSchema },
    prompt: `The user's question is: {{{query}}}`,
});


const chatbotFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatbotInputSchema,
    outputSchema: ChatbotOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
