'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating visual design inspiration based on a text prompt.
 *
 * The flow takes a text prompt as input and returns a data URI containing a generated image.
 * It exports:
 *   - generateDesignInspiration: The main function to trigger the flow.
 *   - GenerateDesignInspirationInput: The input type for the flow.
 *   - GenerateDesignInspirationOutput: The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDesignInspirationInputSchema = z.object({
  prompt: z.string().describe('A text prompt describing the desired design inspiration.'),
});
export type GenerateDesignInspirationInput = z.infer<typeof GenerateDesignInspirationInputSchema>;

const GenerateDesignInspirationOutputSchema = z.object({
  imageUri: z
    .string()
    .describe(
      'A data URI containing the generated image in base64 format. The data URI must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
});
export type GenerateDesignInspirationOutput = z.infer<typeof GenerateDesignInspirationOutputSchema>;

export async function generateDesignInspiration(
  input: GenerateDesignInspirationInput
): Promise<GenerateDesignInspirationOutput> {
  return generateDesignInspirationFlow(input);
}

const generateDesignInspirationPrompt = ai.definePrompt({
  name: 'generateDesignInspirationPrompt',
  input: {schema: GenerateDesignInspirationInputSchema},
  output: {schema: GenerateDesignInspirationOutputSchema},
  prompt: `Generate a visual design inspiration image based on the following prompt: {{{prompt}}}. Return the image as a data URI.
`,
});

const generateDesignInspirationFlow = ai.defineFlow(
  {
    name: 'generateDesignInspirationFlow',
    inputSchema: GenerateDesignInspirationInputSchema,
    outputSchema: GenerateDesignInspirationOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: input.prompt,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate image.');
    }

    return {imageUri: media.url};
  }
);
