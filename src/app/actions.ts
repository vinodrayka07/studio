"use server";

import {
  generateLandingPageLayout,
  type GenerateLandingPageLayoutInput,
  type GenerateLandingPageLayoutOutput,
} from "@/ai/flows/generate-landing-page-layout";
import {
  analyzeLandingPagePerformance,
  type AnalyzeLandingPagePerformanceInput,
  type AnalyzeLandingPagePerformanceOutput,
} from "@/ai/flows/analyze-landing-page-performance";

export async function handleGenerateLayout(
  input: GenerateLandingPageLayoutInput
): Promise<GenerateLandingPageLayoutOutput> {
  try {
    const output = await generateLandingPageLayout(input);
    return output;
  } catch (error) {
    console.error("Error generating layout:", error);
    throw new Error("Failed to generate landing page layout.");
  }
}

export async function handleAnalyzePage(
  input: AnalyzeLandingPagePerformanceInput
): Promise<AnalyzeLandingPagePerformanceOutput> {
  try {
    const output = await analyzeLandingPagePerformance(input);
    return output;
  } catch (error) {
    console.error("Error analyzing page:", error);
    throw new Error("Failed to analyze landing page performance.");
  }
}
