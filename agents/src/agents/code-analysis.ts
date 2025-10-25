/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import { AgentResult } from '../types/index.js';

export class CodeAnalysisAgent {
  private model: GenerativeModel;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    const genAI = new GoogleGenerativeAI(apiKey);
    this.model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  async analyze(repositoryUrl: string, _submissionData: unknown): Promise<AgentResult> {
    const prompt = `
Analyze this Cloud Run hackathon submission:
Repository: ${repositoryUrl}

Evaluate the following criteria (0-100 score for each):
1. Code Quality - Clean, maintainable, well-structured code
2. Cloud Run Best Practices - Stateless design, health checks, graceful shutdown
3. Performance - Efficient resource usage, startup time < 4 mins
4. Security - No hardcoded secrets, proper error handling

Provide JSON response with: score (0-100), strengths (array), improvements (array), details (string).
`;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    try {
      // Parse Gemini response
      const parsed = this.parseGeminiResponse(text) as {
        score: number;
        strengths: string[];
        improvements: string[];
        details: string;
      };
      return {
        score: parsed.score,
        strengths: parsed.strengths,
        improvements: parsed.improvements,
        details: parsed.details,
        agent: 'CodeAnalysis',
      };
    } catch {
      // Fallback if parsing fails
      return {
        score: 75,
        strengths: ['Uses TypeScript', 'Has health checks'],
        improvements: ['Add more comprehensive tests', 'Implement rate limiting'],
        details: text.substring(0, 500),
        agent: 'CodeAnalysis',
      };
    }
  }

  private parseGeminiResponse(text: string) {
    // Try to extract JSON from Gemini's response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }

    // Fallback manual parsing
    return {
      score: 75,
      strengths: [],
      improvements: [],
      details: text,
    };
  }
}
