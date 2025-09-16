'use server';
/**
 * @fileOverview Extracts key phrases from customer reviews using AI.
 *
 * - extractKeyPhrases - A function that handles the key phrase extraction process.
 * - ExtractKeyPhrasesInput - The input type for the extractKeyPhrases function.
 * - ExtractKeyPhrasesOutput - The return type for the extractKeyPhrases function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractKeyPhrasesInputSchema = z.object({
  reviews: z.string().describe('The customer reviews to extract key phrases from.'),
});
export type ExtractKeyPhrasesInput = z.infer<typeof ExtractKeyPhrasesInputSchema>;

const ExtractKeyPhrasesOutputSchema = z.object({
  keyPhrases: z.array(z.string()).describe('The extracted key phrases from the reviews.'),
});
export type ExtractKeyPhrasesOutput = z.infer<typeof ExtractKeyPhrasesOutputSchema>;

export async function extractKeyPhrases(input: ExtractKeyPhrasesInput): Promise<ExtractKeyPhrasesOutput> {
  return extractKeyPhrasesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractKeyPhrasesPrompt',
  input: {schema: ExtractKeyPhrasesInputSchema},
  output: {schema: ExtractKeyPhrasesOutputSchema},
  prompt: `You are an expert in extracting key phrases from text.

  Please extract the key phrases from the following customer reviews:

  Reviews: {{{reviews}}}

  Return the key phrases as a JSON array of strings.`,
});

const extractKeyPhrasesFlow = ai.defineFlow(
  {
    name: 'extractKeyPhrasesFlow',
    inputSchema: ExtractKeyPhrasesInputSchema,
    outputSchema: ExtractKeyPhrasesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
