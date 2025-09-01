// src/ai/flows/analyze-landing-page-performance.ts
'use server';
/**
 * @fileOverview Analyzes landing page performance using AI.
 *
 * - analyzeLandingPagePerformance - Analyzes a landing page and provides suggestions for improvement.
 * - AnalyzeLandingPagePerformanceInput - The input type for the analyzeLandingPagePerformance function.
 * - AnalyzeLandingPagePerformanceOutput - The return type for the analyzeLandingPagePerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeLandingPagePerformanceInputSchema = z.object({
  pageContent: z
    .string()
    .describe('The HTML content of the landing page.'),
  conversionRate: z
    .number()
    .describe('The conversion rate of the landing page (e.g., 0.05 for 5%).'),
  userEngagementMetrics: z
    .string()
    .describe('A string containing a JSON object of user engagement metrics, such as bounce rate, time on page, etc.'),
  businessGoals: z
    .string()
    .describe('Description of the business goals for the landing page.'),
});
export type AnalyzeLandingPagePerformanceInput = z.infer<
  typeof AnalyzeLandingPagePerformanceInputSchema
>;

const AnalyzeLandingPagePerformanceOutputSchema = z.object({
  analysisSummary: z
    .string()
    .describe('A summary of the landing page performance analysis.'),
  suggestions: z
    .string()
    .describe('Specific suggestions for improving the landing page, addressing both design and content.'),
});
export type AnalyzeLandingPagePerformanceOutput = z.infer<
  typeof AnalyzeLandingPagePerformanceOutputSchema
>;

export async function analyzeLandingPagePerformance(
  input: AnalyzeLandingPagePerformanceInput
): Promise<AnalyzeLandingPagePerformanceOutput> {
  return analyzeLandingPagePerformanceFlow(input);
}

const analyzeLandingPagePerformancePrompt = ai.definePrompt({
  name: 'analyzeLandingPagePerformancePrompt',
  input: {schema: AnalyzeLandingPagePerformanceInputSchema},
  output: {schema: AnalyzeLandingPagePerformanceOutputSchema},
  prompt: `You are an AI expert in landing page optimization. Analyze the provided landing page content, conversion rate, and user engagement metrics to provide a comprehensive analysis and actionable suggestions for improvement. Take into account the provided business goals.

Landing Page Content:
{{pageContent}}

Conversion Rate:
{{conversionRate}}

User Engagement Metrics:
{{userEngagementMetrics}}

Business Goals:
{{businessGoals}}

Analysis Summary:
{{{analysisSummary}}}

Suggestions:
{{{suggestions}}}`,
});

const analyzeLandingPagePerformanceFlow = ai.defineFlow(
  {
    name: 'analyzeLandingPagePerformanceFlow',
    inputSchema: AnalyzeLandingPagePerformanceInputSchema,
    outputSchema: AnalyzeLandingPagePerformanceOutputSchema,
  },
  async input => {
    const {output} = await analyzeLandingPagePerformancePrompt(input);
    return output!;
  }
);
