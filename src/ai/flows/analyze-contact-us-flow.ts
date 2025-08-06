'use server';
/**
 * @fileOverview A flow to analyze contact form submissions.
 *
 * - analyzeContactMessage - A function that handles analyzing the contact message.
 * - AnalyzeContactUsInput - The input type for the analyzeContactMessage function.
 * - AnalyzeContactUsOutput - The return type for the analyzeContactMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeContactUsInputSchema = z.object({
  message: z.string().describe('The message content.'),
});
export type AnalyzeContactUsInput = z.infer<typeof AnalyzeContactUsInputSchema>;

const AnalyzeContactUsOutputSchema = z.object({
  category: z.string().describe('The category of the message. Examples: "Service Inquiry", "Billing Question", "Feedback", "Provider Application", "General Question".'),
  sentiment: z.string().describe('The sentiment of the message. Examples: "Positive", "Negative", "Neutral".'),
});
export type AnalyzeContactUsOutput = z.infer<typeof AnalyzeContactUsOutputSchema>;

export async function analyzeContactMessage(
  input: AnalyzeContactUsInput
): Promise<AnalyzeContactUsOutput> {
  return analyzeContactUsFlow(input);
}

const prompt = ai.definePrompt({
    name: 'analyzeContactUsPrompt',
    input: { schema: AnalyzeContactUsInputSchema },
    output: { schema: AnalyzeContactUsOutputSchema },
    prompt: `You are an AI assistant for a service company. Analyze the following customer message to determine its category and sentiment.

    Message: {{{message}}}
    
    Categorize the message into one of the following: "Service Inquiry", "Billing Question", "Feedback", "Provider Application", "General Question".
    Determine the sentiment as one of the following: "Positive", "Negative", "Neutral".
    `,
});


const analyzeContactUsFlow = ai.defineFlow(
  {
    name: 'analyzeContactUsFlow',
    inputSchema: AnalyzeContactUsInputSchema,
    outputSchema: AnalyzeContactUsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
