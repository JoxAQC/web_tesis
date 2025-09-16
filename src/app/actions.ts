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

export async function analyzeUrl(url: string): Promise<any> {
  try {
    const response = await fetch('http://localhost:8000/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Failed to analyze URL');
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error("Error analyzing URL:", error);
    return { error: error.message || "An unknown error occurred." };
  }
}
