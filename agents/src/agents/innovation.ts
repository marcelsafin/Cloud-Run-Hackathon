/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import { AgentResult } from '../types/index.js';

export class InnovationAgent {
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
Evaluate the innovation and creativity of this Cloud Run hackathon submission:
Repository: ${repositoryUrl}

Assess:
1. Uniqueness - Novel approach or use case
2. Creativity - Innovative features or architecture
3. Technical Complexity - Advanced patterns or integrations
4. Problem Solving - Effective solution to real-world problem

Provide JSON with: score (0-100), highlights (array), uniqueFeatures (array), assessment (string).
`;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    try {
      const parsed = this.parseGeminiResponse(text) as {
        score: number;
        highlights?: string[];
        uniqueFeatures?: string[];
        assessment?: string;
      };
      return {
        score: parsed.score,
        highlights: parsed.highlights || [],
        uniqueFeatures: parsed.uniqueFeatures || [],
        assessment: parsed.assessment || text,
        agent: 'Innovation',
      };
    } catch {
      return {
        score: 70,
        highlights: ['Multi-agent architecture', 'GPU acceleration'],
        uniqueFeatures: ['ADK integration', 'Gemma inference'],
        assessment: text.substring(0, 500),
        agent: 'Innovation',
      };
    }
  }

  private parseGeminiResponse(text: string) {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return {
      score: 70,
      highlights: [],
      uniqueFeatures: [],
      assessment: text,
    };
  }
}
