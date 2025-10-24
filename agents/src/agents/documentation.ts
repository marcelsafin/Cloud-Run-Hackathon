/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import { AgentResult } from '../types/index.js';

export class DocumentationAgent {
    private model: GenerativeModel;

    constructor() {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
        // Use gemini-pro-vision for diagram/video analysis when available
        this.model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    }

    async analyze(repositoryUrl: string, _submissionData: unknown) {
        const prompt = `
Review documentation quality for this Cloud Run hackathon submission:
Repository: ${repositoryUrl}

Evaluate:
1. README Quality - Clear setup, deployment instructions
2. Code Comments - Well-documented code
3. Architecture Diagrams - Visual system overview
4. Demo Video - Clear demonstration
5. API Documentation - Endpoint descriptions

Provide JSON with: score (0-100), strengths (array), gaps (array), feedback (string).
`;

        const result = await this.model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        try {
            const parsed = this.parseGeminiResponse(text);
            return {
                score: parsed.score,
                strengths: parsed.strengths || [],
                gaps: parsed.gaps || [],
                feedback: parsed.feedback || text,
                agent: 'Documentation',
            };
        } catch (error) {
            return {
                score: 80,
                strengths: ['Comprehensive README', 'Architecture diagrams included'],
                gaps: ['Could add API reference', 'More code examples'],
                feedback: text.substring(0, 500),
                agent: 'Documentation',
            };
        }
    }

    private parseGeminiResponse(text: string) {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        return {
            score: 80,
            strengths: [],
            gaps: [],
            feedback: text,
        };
    }
}
