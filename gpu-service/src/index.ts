/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 *
 * GPU-Accelerated Gemma Inference Service
 * Runs on NVIDIA L4 GPU in europe-west1 or europe-west4
 */

import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GemmaInferenceEngine } from './gemma/inference';
import { createLogger } from './utils/logger';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8082;
const logger = createLogger('GPUService');

app.use(cors());
app.use(express.json({ limit: '50mb' })); // Large payloads for image/video analysis

// Health checks
app.get('/health', (req: Request, res: Response): void => {
    res.status(200).json({
        status: 'healthy',
        service: 'gpu-inference',
        gpu: process.env.GPU_TYPE || 'NVIDIA L4',
    });
});
app.get('/healthz', (req: Request, res: Response): void => {
    res.sendStatus(200);
});

// GPU inference endpoint
app.post(
    '/api/infer',
    async (
        req: Request<
            Record<string, never>,
            unknown,
            { prompt?: string; model?: string; maxTokens?: number; temperature?: number }
        >,
        res: Response
    ): Promise<void> => {
        try {
            const { prompt, model, maxTokens, temperature } = req.body;

            if (!prompt) {
                res.status(400).json({ error: 'prompt is required' });
                return;
            }

            logger.info(`GPU inference request: ${prompt.substring(0, 50)}...`);

            const engine = new GemmaInferenceEngine();
            const result = await engine.generate({
                prompt,
                model: model || 'gemma-7b',
                maxTokens: maxTokens || 2048,
                temperature: temperature || 0.7,
            });

            logger.info(`Inference complete. Tokens: ${result.tokens}`);

            res.json({
                success: true,
                text: result.text,
                tokens: result.tokens,
                latency: result.latency,
                model: result.model,
                timestamp: new Date().toISOString(),
            });
        } catch (error) {
            logger.error('Inference failed:', error);
            res.status(500).json({
                error: 'Inference failed',
                message: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    });

// Vision analysis endpoint (for diagrams/videos)
app.post(
    '/api/analyze-visual',
    async (
        req: Request<
            Record<string, never>,
            unknown,
            { imageUrl?: string; videoUrl?: string; prompt?: string }
        >,
        res: Response
    ): Promise<void> => {
        try {
            const { imageUrl, videoUrl, prompt } = req.body;

            if (!imageUrl && !videoUrl) {
                res.status(400).json({ error: 'imageUrl or videoUrl is required' });
                return;
            }

            logger.info(`Visual analysis request: ${imageUrl || videoUrl}`);

            const engine = new GemmaInferenceEngine();
            const result = await engine.analyzeVisual({
                imageUrl,
                videoUrl,
                prompt: prompt || 'Analyze this visual content in detail',
            });

            logger.info('Visual analysis complete');

            res.json({
                success: true,
                analysis: result.analysis,
                confidence: result.confidence,
                tags: result.tags,
                timestamp: new Date().toISOString(),
            });
        } catch (error) {
            logger.error('Visual analysis failed:', error);
            res.status(500).json({
                error: 'Visual analysis failed',
                message: error instanceof Error ? error.message : 'Unknown error',
            });
        }
    });

// Graceful shutdown
process.on('SIGTERM', () => {
    logger.info('SIGTERM received, shutting down gracefully...');
    process.exit(0);
});

app.listen(PORT, () => {
    logger.info(`⚡ GPU Inference Service running on port ${PORT}`);
    logger.info(`🎮 GPU: ${process.env.GPU_TYPE || 'NVIDIA L4'}`);
    logger.info(`📊 Health check: http://localhost:${PORT}/health`);
});
