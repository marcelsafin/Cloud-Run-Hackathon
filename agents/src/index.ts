/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 *
 * AI Agent Coordinator - Orchestrates multi-agent analysis workflow
 */

import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createLogger } from './utils/logger';
import { CodeAnalysisAgent } from './agents/code-analysis';
import { InnovationAgent } from './agents/innovation';
import { DocumentationAgent } from './agents/documentation';
import { ComplianceAgent } from './agents/compliance';
import { AgentResult } from './types/index.js';

dotenv.config();

// Timeout wrapper for agent execution (max 30 seconds per agent)
const AGENT_TIMEOUT_MS = 30000;

async function withTimeout<T>(
	promise: Promise<T>,
	timeoutMs: number,
	agentName: string
): Promise<T> {
	return Promise.race([
		promise,
		new Promise<T>((_, reject) =>
			setTimeout(
				() => reject(new Error(`${agentName} timed out after ${timeoutMs}ms`)),
				timeoutMs
			)
		),
	]);
}

const app = express();
const PORT = process.env.PORT || 8081;
const logger = createLogger('AgentCoordinator');

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health checks
app.get('/health', (req: Request, res: Response): void => {
	res.status(200).json({ status: 'healthy', service: 'agents' });
});
app.get('/healthz', (req: Request, res: Response): void => {
	res.sendStatus(200);
});

// Agent orchestration endpoint
app.post(
	'/api/analyze',
	async (
		req: Request<
			Record<string, never>,
			unknown,
			{ repositoryUrl?: string; submissionData?: unknown }
		>,
		res: Response
	) => {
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

			// Parallel agent execution with timeout handling
			const results = await Promise.allSettled([
				withTimeout(
					codeAgent.analyze(repositoryUrl, submissionData),
					AGENT_TIMEOUT_MS,
					'CodeAnalysisAgent'
				),
				withTimeout(
					innovationAgent.analyze(repositoryUrl, submissionData),
					AGENT_TIMEOUT_MS,
					'InnovationAgent'
				),
				withTimeout(
					docsAgent.analyze(repositoryUrl, submissionData),
					AGENT_TIMEOUT_MS,
					'DocumentationAgent'
				),
				withTimeout(
					complianceAgent.analyze(repositoryUrl, submissionData),
					AGENT_TIMEOUT_MS,
					'ComplianceAgent'
				),
			]);

			// Extract results and handle failures gracefully
			const codeResult = results[0].status === 'fulfilled' 
				? results[0].value 
				: createFallbackResult('CodeAnalysis', results[0].reason);
			const innovationResult = results[1].status === 'fulfilled'
				? results[1].value
				: createFallbackResult('Innovation', results[1].reason);
			const docsResult = results[2].status === 'fulfilled'
				? results[2].value
				: createFallbackResult('Documentation', results[2].reason);
			const complianceResult = results[3].status === 'fulfilled'
				? results[3].value
				: createFallbackResult('Compliance', results[3].reason);

			// Log any failures
			results.forEach((result, index) => {
				if (result.status === 'rejected') {
					const agentNames = ['CodeAnalysis', 'Innovation', 'Documentation', 'Compliance'];
					logger.error(`${agentNames[index]} failed:`, result.reason);
				}
			});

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

// Create fallback result for failed agents
function createFallbackResult(agentName: string, error: Error): AgentResult {
	return {
		score: 0,
		agent: agentName,
		details: `Agent failed: ${error.message}`,
		improvements: ['Agent execution failed - please retry'],
		strengths: [],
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
