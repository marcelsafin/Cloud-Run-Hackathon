/*
 * Copyright 2025 Marcel Safin
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint (required by Cloud Run)
app.get('/health', (req: Request, res: Response): void => {
	res.status(200).json({ status: 'healthy', service: 'api-gateway' });
});

app.get('/healthz', (req: Request, res: Response): void => {
	res.status(200).json({ status: 'ok' });
});

// Root endpoint
app.get('/', (req: Request, res: Response): void => {
	res.json({
		message: 'AI Submission Analyzer - API Gateway',
		version: '1.0.0',
		endpoints: {
			health: '/health',
			healthz: '/healthz',
		},
	});
});

// API routes
app.get('/api/status', (req: Request, res: Response): void => {
	res.json({
		status: 'running',
		timestamp: new Date().toISOString(),
		services: {
			frontend: 'connected',
			agents: 'pending',
			gpu: 'pending',
		},
	});
});

// Analyze submission endpoint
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
			const { repositoryUrl, submissionData } = req.body; if (!repositoryUrl) {
				return res.status(400).json({ error: 'repositoryUrl is required' });
			}

			// eslint-disable-next-line no-console
			console.log(`📝 Analyzing submission: ${repositoryUrl}`);

			// Forward to agents service
			const agentsUrl = process.env.AGENTS_URL || 'http://localhost:8081';
			const response = await fetch(`${agentsUrl}/api/analyze`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					repositoryUrl,
					submissionData,
				}),
			});

			if (!response.ok) {
				const error = await response.json();
				return res.status(response.status).json(error);
			}

			const result = await response.json();
			// eslint-disable-next-line no-console
			console.log(`✅ Analysis complete for ${repositoryUrl}`);

			res.json(result);
		} catch (error) {
			// eslint-disable-next-line no-console
			console.error('Analysis error:', error);
			res.status(500).json({
				error: 'Analysis failed',
				message: error instanceof Error ? error.message : 'Unknown error',
			});
		}
	});

// Graceful shutdown handler (Cloud Run requirement)
process.on('SIGTERM', () => {
	// eslint-disable-next-line no-console
	console.log('SIGTERM signal received: closing HTTP server');
	process.exit(0);
});

// Start server
app.listen(PORT, () => {
	// eslint-disable-next-line no-console
	console.log(`🚀 Backend API Gateway running on port ${PORT}`);
	// eslint-disable-next-line no-console
	console.log(`📊 Health check: http://localhost:${PORT}/health`);
});
