'use server';
/**
 * @fileOverview A flow to handle provider join form submissions.
 *
 * - saveProviderApplication - A function that handles saving the provider application.
 * - ProviderApplicationInput - The input type for the saveProviderApplication function.
 * - ProviderApplicationOutput - The return type for the saveProviderApplication function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { db } from '@/services/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const ProviderApplicationInputSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email.",
  }),
  phone: z.string().min(10, {
    message: "Please enter a valid phone number.",
  }),
  service: z.string({
    required_error: "Please select a service to offer.",
  }),
});
export type ProviderApplicationInput = z.infer<typeof ProviderApplicationInputSchema>;

const ProviderApplicationOutputSchema = z.object({
  success: z.boolean().describe('Whether the application was saved successfully.'),
});
export type ProviderApplicationOutput = z.infer<typeof ProviderApplicationOutputSchema>;

export async function saveProviderApplication(
  input: ProviderApplicationInput
): Promise<ProviderApplicationOutput> {
  return joinProviderFlow(input);
}

const joinProviderFlow = ai.defineFlow(
  {
    name: 'joinProviderFlow',
    inputSchema: ProviderApplicationInputSchema,
    outputSchema: ProviderApplicationOutputSchema,
  },
  async (input) => {
    console.log('Received provider application:', input);
    
    try {
      await addDoc(collection(db, "provider_applications"), {
        ...input,
        createdAt: serverTimestamp(),
      });
      return { success: true };
    } catch (error) {
      console.error("Error saving provider application to Firestore:", error);
      return { success: false };
    }
  }
);
