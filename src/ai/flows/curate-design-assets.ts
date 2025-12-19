'use server';

/**
 * @fileOverview This file defines a Genkit flow for curating design assets based on project context and popularity.
 *
 * - curateDesignAssets - A function that curates design assets (icons, images) based on the project's context and popularity.
 * - CurateDesignAssetsInput - The input type for the curateDesignAssets function.
 * - CurateDesignAssetsOutput - The return type for the curateDesignAssets function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CurateDesignAssetsInputSchema = z.object({
  projectContext: z
    .string()
    .describe('The context of the design project, e.g., "a mobile app for food delivery".'),
  assetType: z.enum(['icon', 'image']).describe('The type of design asset to curate.'),
  popularity: z
    .enum(['high', 'medium', 'low'])
    .describe('The desired popularity level of the assets.'),
});
export type CurateDesignAssetsInput = z.infer<typeof CurateDesignAssetsInputSchema>;

const CurateDesignAssetsOutputSchema = z.object({
  assets: z.array(z.string()).describe('A list of URLs to relevant design assets.'),
});
export type CurateDesignAssetsOutput = z.infer<typeof CurateDesignAssetsOutputSchema>;

export async function curateDesignAssets(input: CurateDesignAssetsInput): Promise<CurateDesignAssetsOutput> {
  return curateDesignAssetsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'curateDesignAssetsPrompt',
  input: {schema: CurateDesignAssetsInputSchema},
  output: {schema: CurateDesignAssetsOutputSchema},
  prompt: `You are a design assistant helping users find relevant design assets for their projects.

  Based on the project context, asset type, and desired popularity level, curate a list of relevant asset URLs.

  Project Context: {{{projectContext}}}
  Asset Type: {{{assetType}}}
  Popularity: {{{popularity}}}

  Return a JSON array of asset URLs that are relevant to the project context, of the specified asset type, and match the desired popularity level. Consider that the images that you return must be accessible for anyone.
  If you cannot find any assets for this project return an empty array.
  Ensure the assets returned match the asset type.`,
});

const curateDesignAssetsFlow = ai.defineFlow(
  {
    name: 'curateDesignAssetsFlow',
    inputSchema: CurateDesignAssetsInputSchema,
    outputSchema: CurateDesignAssetsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
