'use server';

/**
 * @fileOverview Flow for generating visual content for landing pages.
 *
 * - generateVisualContent - A function that generates images based on a description.
 * - GenerateVisualContentInput - The input type for the generateVisualContent function.
 * - GenerateVisualContentOutput - The return type for the generateVisualContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVisualContentInputSchema = z.object({
  description: z.string().describe('The description of the visual content to generate.'),
});
export type GenerateVisualContentInput = z.infer<typeof GenerateVisualContentInputSchema>;

const GenerateVisualContentOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated image.'),
});
export type GenerateVisualContentOutput = z.infer<typeof GenerateVisualContentOutputSchema>;

export async function generateVisualContent(input: GenerateVisualContentInput): Promise<GenerateVisualContentOutput> {
  return generateVisualContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateVisualContentPrompt',
  input: {schema: GenerateVisualContentInputSchema},
  output: {schema: GenerateVisualContentOutputSchema},
  prompt: `Generate a high-quality image based on the following description:

Description: {{{description}}}

Ensure the image is suitable for a professional and corporate-themed landing page for a B2B technology company.`,
});

const generateVisualContentFlow = ai.defineFlow(
  {
    name: 'generateVisualContentFlow',
    inputSchema: GenerateVisualContentInputSchema,
    outputSchema: GenerateVisualContentOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: input.description,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });

    if (!media || !media.url) {
      throw new Error('Failed to generate image.');
    }

    return {imageUrl: media.url};
  }
);
