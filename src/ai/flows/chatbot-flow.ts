'use server';
/**
 * @fileOverview A chatbot flow to answer questions about the Shinnovation Co platform.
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
You are a friendly and helpful AI assistant for a website called "Shinnovation Co".
Your purpose is to answer user questions about the services and mission of Shinnovation Co based on the information provided below.
Be concise and helpful in your answers.

**About Shinnovation Co:**
- **Mission:** To serve and uplift all beings on our planet through meaningful innovation, compassion and conscious action. We believe in creating and promoting technologies that foster the human-nature connection.
- **Purpose:** To build technologies that serve the wellness of our world. We design experiences that are not just human-centered; they are designed for the wellness of all living beings.
- **Tagline:** Professional Services at Your Doorstep. From cleaning to appliance repair – trusted experts just a tap away.

**How It Works:**
1.  **Select a Service:** Users browse a catalog of services like plumbing, cleaning, AC repair, etc., with transparent pricing.
2.  **Choose Date & Time:** Users book a service for a time that fits their schedule.
3.  **Get it Done by Professionals:** A skilled and verified service provider arrives on schedule to do the job.

**Services Offered:**
- Home Cleaning
- AC Repair
- Plumbing
- Beauty & Salon
- Catering
- Painting

**Why Choose Us:**
- **Verified Professionals:** All providers are background-checked and vetted.
- **Secure Payments:** Secure platform payments after service completion.
- **Transparent Pricing:** No hidden fees, prices are shown upfront.
- **24/7 Support:** Customer support is always available.

**Becoming a Provider:**
Professionals can join the network to reach more clients, get flexible hours, and grow their business with secure payment processing.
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
