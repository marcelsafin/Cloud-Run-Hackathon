/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 *
 * AI Agent Coordinator - Orchestrates multi-agent analysis workflow
 */

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { CodeAnalysisAgent } from './agents/code-analysis';
import { InnovationAgent } from './agents/innovation';
import { DocumentationAgent } from './agents/documentation';
import { ComplianceAgent } from './agents/compliance';
import { createLogger } from './utils/logger';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8081;
const logger = createLogger('AgentCoordinator');

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health checks
app.get('/health', (req, res) => res.status(200).json({ status: 'healthy', service: 'agents' }));
app.get('/healthz', (req, res) => res.sendStatus(200));

// Agent orchestration endpoint
app.post('/api/analyze', async (req, res) => {
    try {
        const { repositoryUrl, submissionData } = req.body;

        if (!repositoryUrl) {
            return res.status(400).json({ error: 'repositoryUrl is required' });
        }

        logger.info(`Starting analysis for: ${repositoryUrl}`);

        // Initialize agents
        const codeAgent = new CodeAnalysisAgent();
        const innovationAgent = new InnovationAgent();
        const docsAgent = new DocumentationAgent();
        const complianceAgent = new ComplianceAgent();

        // Parallel agent execution
        const [codeResult, innovationResult, docsResult, complianceResult] = await Promise.all([
            codeAgent.analyze(repositoryUrl, submissionData),
            innovationAgent.analyze(repositoryUrl, submissionData),
            docsAgent.analyze(repositoryUrl, submissionData),
            complianceAgent.analyze(repositoryUrl, submissionData),
        ]);

        // Aggregate results
        const finalScore = calculateFinalScore({
            code: codeResult,
            innovation: innovationResult,
            documentation: docsResult,
            compliance: complianceResult,
        });

        logger.info(`Analysis complete. Final score: ${finalScore.total}/100`);

        res.json({
            success: true,
            score: finalScore,
            details: {
                code: codeResult,
                innovation: innovationResult,
                documentation: docsResult,
                compliance: complianceResult,
            },
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        logger.error('Analysis failed:', error);
        res.status(500).json({
            error: 'Analysis failed',
            message: error instanceof Error ? error.message : 'Unknown error',
        });
    }
});

// Calculate weighted final score
function calculateFinalScore(results: {
    code: { score: number };
    innovation: { score: number };
    documentation: { score: number };
    compliance: { score: number };
}) {
    const weights = {
        code: 0.3,
        innovation: 0.25,
        documentation: 0.25,
        compliance: 0.2,
    };

    const total = Math.round(
        results.code.score * weights.code +
        results.innovation.score * weights.innovation +
        results.documentation.score * weights.documentation +
        results.compliance.score * weights.compliance
    );

    return {
        total,
        breakdown: {
            code: results.code.score,
            innovation: results.innovation.score,
            documentation: results.documentation.score,
            compliance: results.compliance.score,
        },
    };
}

// Graceful shutdown
process.on('SIGTERM', () => {
    logger.info('SIGTERM received, shutting down gracefully...');
    process.exit(0);
});

app.listen(PORT, () => {
    logger.info(`🤖 Agent Coordinator running on port ${PORT}`);
    logger.info(`📊 Health check: http://localhost:${PORT}/health`);
});
