'use server';

/**
 * @fileOverview AI-powered chocolate description enhancer.
 *
 * - enhanceChocolateDescription - A function that enhances chocolate descriptions with AI.
 * - EnhanceChocolateDescriptionInput - The input type for the enhanceChocolateDescription function.
 * - EnhanceChocolateDescriptionOutput - The return type for the enhanceChocolateDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceChocolateDescriptionInputSchema = z.object({
  name: z.string().describe('The name of the chocolate.'),
  description: z.string().describe('The current description of the chocolate.'),
  type: z.string().describe('The type of chocolate (e.g., dark, milk, white).'),
  ingredients: z.string().describe('A list of ingredients in the chocolate.'),
});
export type EnhanceChocolateDescriptionInput = z.infer<typeof EnhanceChocolateDescriptionInputSchema>;

const EnhanceChocolateDescriptionOutputSchema = z.object({
  enhancedTitle: z.string().describe('An enhanced, more appealing title for the chocolate.'),
  promotionalMessage: z.string().describe('A short promotional message to attract customers.'),
  enhancedDescription: z.string().describe('An enhanced description of the chocolate.'),
});
export type EnhanceChocolateDescriptionOutput = z.infer<typeof EnhanceChocolateDescriptionOutputSchema>;

export async function enhanceChocolateDescription(
  input: EnhanceChocolateDescriptionInput
): Promise<EnhanceChocolateDescriptionOutput> {
  return enhanceChocolateDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'enhanceChocolateDescriptionPrompt',
  input: {schema: EnhanceChocolateDescriptionInputSchema},
  output: {schema: EnhanceChocolateDescriptionOutputSchema},
  prompt: `You are an expert marketing copywriter specializing in chocolates.

You will receive the name, description, type, and ingredients of a chocolate. Your goal is to enhance the description to be more appealing to customers, as well as generating an enhanced title and promotional message.

Chocolate Name: {{{name}}}
Chocolate Type: {{{type}}}
Current Description: {{{description}}}
Ingredients: {{{ingredients}}}

Instructions:
1.  Craft a new, enhanced title for the chocolate that is attention-grabbing and highlights its best qualities.
2.  Write a short promotional message (one sentence) that will entice customers to purchase the chocolate.
3.  Improve the existing description to be more vivid, descriptive, and persuasive.

Output:
Return the enhanced title, promotional message and enhanced description as JSON.
`, // Ensure output is valid JSON.
});

const enhanceChocolateDescriptionFlow = ai.defineFlow(
  {
    name: 'enhanceChocolateDescriptionFlow',
    inputSchema: EnhanceChocolateDescriptionInputSchema,
    outputSchema: EnhanceChocolateDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
