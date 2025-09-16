"use server";

import { extractKeyPhrases } from '@/ai/flows/extract-key-phrases-from-reviews';

export async function generateKeyPhrases(reviews: string): Promise<string[]> {
  try {
    const result = await extractKeyPhrases({ reviews });
    return result.keyPhrases;
  } catch (error) {
    console.error("Error extracting key phrases:", error);
    return ["Error: Could not analyze phrases."];
  }
}
