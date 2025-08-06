'use server';
/**
 * @fileOverview A flow to handle contact form submissions.
 *
 * - saveContactMessage - A function that handles saving the contact message.
 * - ContactUsInput - The input type for the saveContactMessage function.
 * - ContactUsOutput - The return type for the saveContactMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { analyzeContactMessage } from './analyze-contact-us-flow';
import { db } from '@/services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const ContactUsInputSchema = z.object({
  name: z.string().describe('The name of the person sending the message.'),
  email: z.string().email().describe('The email of the person.'),
  message: z.string().describe('The message content.'),
  service: z.string().optional().describe('The service the user is interested in.'),
});
export type ContactUsInput = z.infer<typeof ContactUsInputSchema>;

const ContactUsOutputSchema = z.object({
  success: z.boolean().describe('Whether the message was saved successfully.'),
  category: z.string().describe('The category of the message.'),
  sentiment: z.string().describe('The sentiment of the message.'),
});
export type ContactUsOutput = z.infer<typeof ContactUsOutputSchema>;

export async function saveContactMessage(
  input: ContactUsInput
): Promise<ContactUsOutput> {
  return contactUsFlow(input);
}

const contactUsFlow = ai.defineFlow(
  {
    name: 'contactUsFlow',
    inputSchema: ContactUsInputSchema,
    outputSchema: ContactUsOutputSchema,
  },
  async (input) => {
    console.log('Received contact message:', input);

    const analysis = await analyzeContactMessage({ message: input.message });

    try {
      const docToSave: Record<string, any> = {
        ...input,
        ...analysis,
        createdAt: serverTimestamp(),
      };
      
      if (!input.service) {
        delete docToSave.service;
      }

      await addDoc(collection(db, "contacts"), docToSave);
       return {
        success: true,
        ...analysis
      };
    } catch (error) {
      console.error("Error saving contact message to Firestore:", error);
      return {
        success: false,
        category: "N/A",
        sentiment: "N/A"
      }
    }
  }
);
