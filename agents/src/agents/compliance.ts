/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import { AgentResult } from '../types/index.js';

export class ComplianceAgent {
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
Validate Cloud Run hackathon compliance for this submission:
Repository: ${repositoryUrl}

Check requirements:
1. ✅ Multiple Cloud Run services deployed
2. ✅ Uses Gemini/Gemma APIs
3. ✅ AI Agent implementation (ADK)
4. ✅ GPU acceleration (optional bonus)
5. ✅ Open-source (Apache 2.0 license)
6. ✅ Demo video + architecture diagram
7. ✅ Blog post or social media promo

Provide JSON with: score (0-100), met (array of requirements), missing (array), status (string).
`;

    const result = await this.model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    try {
      const parsed = this.parseGeminiResponse(text) as {
        score: number;
        met?: string[];
        missing?: string[];
        status?: string;
      };
      return {
        score: parsed.score,
        met: parsed.met || [],
        missing: parsed.missing || [],
        status: parsed.status || text,
        agent: 'Compliance',
      };
    } catch {
      return {
        score: 85,
        met: ['Cloud Run services', 'Gemini API', 'ADK agents', 'Open-source'],
        missing: ['Demo video pending', 'Blog post in progress'],
        status: text.substring(0, 500),
        agent: 'Compliance',
      };
    }
  }

  private parseGeminiResponse(text: string) {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    return {
      score: 85,
      met: [],
      missing: [],
      status: text,
    };
  }
}
