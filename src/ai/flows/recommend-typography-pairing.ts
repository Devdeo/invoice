'use server';

/**
 * @fileOverview This file defines a Genkit flow for recommending typography pairings based on project style and purpose.
 *
 * The flow takes a project style and purpose as input and returns a recommendation for a suitable font pairing.
 *
 * @fileOverview
 * recommendTypographyPairing - A function that recommends a typography pairing.
 * RecommendTypographyPairingInput - The input type for the recommendTypographyPairing function.
 * RecommendTypographyPairingOutput - The output type for the recommendTypographyPairing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendTypographyPairingInputSchema = z.object({
  projectStyle: z
    .string()
    .describe('The overall style of the project (e.g., modern, classic, playful).'),
  projectPurpose: z
    .string()
    .describe('The main purpose of the project (e.g., marketing, editorial, UI).'),
});
export type RecommendTypographyPairingInput = z.infer<
  typeof RecommendTypographyPairingInputSchema
>;

const RecommendTypographyPairingOutputSchema = z.object({
  headlineFont: z.string().describe('Recommended font for headlines.'),
  bodyFont: z.string().describe('Recommended font for body text.'),
  rationale: z
    .string()
    .describe(
      'Explanation of why the font pairing is suitable for the given style and purpose.'
    ),
});
export type RecommendTypographyPairingOutput = z.infer<
  typeof RecommendTypographyPairingOutputSchema
>;

export async function recommendTypographyPairing(
  input: RecommendTypographyPairingInput
): Promise<RecommendTypographyPairingOutput> {
  return recommendTypographyPairingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendTypographyPairingPrompt',
  input: {schema: RecommendTypographyPairingInputSchema},
  output: {schema: RecommendTypographyPairingOutputSchema},
  prompt: `You are an expert in typography and design principles.

  Based on the project style and purpose provided, recommend a suitable font pairing (headline and body font).
  Explain why the recommended pairing is appropriate for the given context. Provide concrete font names.

  Project Style: {{{projectStyle}}}
  Project Purpose: {{{projectPurpose}}}

  Considerations:
  - Readability: Ensure the body font is easy to read for extended text.
  - Visual Hierarchy: The headline font should create a clear visual hierarchy.
  - Style Compatibility: The fonts should complement each other and match the project's overall style.
`,
});

const recommendTypographyPairingFlow = ai.defineFlow(
  {
    name: 'recommendTypographyPairingFlow',
    inputSchema: RecommendTypographyPairingInputSchema,
    outputSchema: RecommendTypographyPairingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
