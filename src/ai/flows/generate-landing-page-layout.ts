'use server';

/**
 * @fileOverview Generates a landing page layout based on a prompt describing the B2B technology company and its goals.
 *
 * - generateLandingPageLayout - A function that handles the landing page layout generation process.
 * - GenerateLandingPageLayoutInput - The input type for the generateLandingPageLayout function.
 * - GenerateLandingPageLayoutOutput - The return type for the generateLandingPageLayout function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateLandingPageLayoutInputSchema = z.object({
  prompt: z
    .string()
    .describe(
      'A description of the B2B technology company, its goals, and the desired style of the landing page.'
    ),
});
export type GenerateLandingPageLayoutInput = z.infer<
  typeof GenerateLandingPageLayoutInputSchema
>;

const GenerateLandingPageLayoutOutputSchema = z.object({
  layout: z
    .string()
    .describe(
      'A description of the landing page layout, including sections, elements, and their arrangement.'
    ),
  visualContentSuggestions: z
    .string()
    .describe(
      'Suggestions for visual content (images, graphics) to enhance the landing page.'
    ),
});
export type GenerateLandingPageLayoutOutput = z.infer<
  typeof GenerateLandingPageLayoutOutputSchema
>;

export async function generateLandingPageLayout(
  input: GenerateLandingPageLayoutInput
): Promise<GenerateLandingPageLayoutOutput> {
  return generateLandingPageLayoutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateLandingPageLayoutPrompt',
  input: {schema: GenerateLandingPageLayoutInputSchema},
  output: {schema: GenerateLandingPageLayoutOutputSchema},
  prompt: `You are an expert web designer specializing in creating professional and corporate-themed landing pages for B2B technology companies.

You will use the following information to generate a landing page layout and suggest visual content.

Description: {{{prompt}}}

Based on the description, create a detailed landing page layout, including sections, elements, and their arrangement. Also, provide suggestions for visual content (images, graphics) to enhance the landing page.

The landing page should have a professional and corporate visual style, suitable for a B2B technology company. Consider using a deep navy blue (#1E3A8A) primary color, light grey (#F0F3F5) background color, and teal (#38A3A5) accent color. Use 'Poppins' (sans-serif) for headlines and 'PT Sans' for body text. Incorporate sharp, minimalist icons.

Focus on optimizing the layout for readability and scannability, with clear sections for headings, descriptions, and calls to action.

{{#if includeLeadCaptureForm}}
Include a section for a lead capture form, with fields for name, email, company, and a brief message.
{{/if}}`,
});

const generateLandingPageLayoutFlow = ai.defineFlow(
  {
    name: 'generateLandingPageLayoutFlow',
    inputSchema: GenerateLandingPageLayoutInputSchema,
    outputSchema: GenerateLandingPageLayoutOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
