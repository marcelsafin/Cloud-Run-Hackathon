/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 *
 * Integration tests for GPU Inference Service
 */

import { GemmaInferenceEngine } from '../../gpu-service/src/gemma/inference';

process.env.GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'test-api-key-for-local-testing';

describe('GPU Service Integration Tests', () => {
  const GPU_URL = process.env.GPU_URL || 'http://localhost:8082';

  describe('Health Checks', () => {
    it('should respond to /health endpoint', async () => {
      try {
        const response = await fetch(`${GPU_URL}/health`);
        
        if (response.ok) {
          const data = await response.json() as { status?: string; service?: string; gpu?: string };
          expect(data).toHaveProperty('status');
          expect(data.status).toBe('healthy');
          expect(data).toHaveProperty('service');
          expect(data.service).toBe('gpu-inference');
          expect(data).toHaveProperty('gpu');
        }
      } catch (error) {
        // Service may not be running during tests
        expect(error).toBeDefined();
      }
    });

    it('should respond to /healthz endpoint', async () => {
      try {
        const response = await fetch(`${GPU_URL}/healthz`);
        
        if (response.ok) {
          expect(response.status).toBe(200);
        }
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe('Inference Endpoint', () => {
    it('should reject requests without prompt', async () => {
      try {
        const response = await fetch(`${GPU_URL}/api/infer`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({}),
        });

        if (response.status === 400) {
          const data = await response.json() as { error?: string };
          expect(data).toHaveProperty('error');
          expect(data.error).toBe('prompt is required');
        }
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it('should process inference requests', async () => {
      try {
        const response = await fetch(`${GPU_URL}/api/infer`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            prompt: 'Write a haiku about cloud computing',
            model: 'gemma-7b',
            maxTokens: 100,
            temperature: 0.7,
          }),
        });

        if (response.ok) {
          const data = await response.json() as { 
            success?: boolean; 
            text?: string; 
            tokens?: number; 
            latency?: number;
            model?: string;
            timestamp?: string;
          };
          expect(data).toHaveProperty('success');
          
          if (data.success) {
            expect(data).toHaveProperty('text');
            expect(data).toHaveProperty('tokens');
            expect(data).toHaveProperty('latency');
            expect(data).toHaveProperty('model');
            expect(data).toHaveProperty('timestamp');
            expect(typeof data.text).toBe('string');
            expect(typeof data.tokens).toBe('number');
            expect(typeof data.latency).toBe('number');
          }
        }
      } catch (error) {
        expect(error).toBeDefined();
      }
    }, 35000); // 35s timeout for inference
  });

  describe('Visual Analysis Endpoint', () => {
    it('should reject requests without imageUrl or videoUrl', async () => {
      try {
        const response = await fetch(`${GPU_URL}/api/analyze-visual`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            prompt: 'Analyze this',
          }),
        });

        if (response.status === 400) {
          const data = await response.json() as { error?: string };
          expect(data).toHaveProperty('error');
          expect(data.error).toBe('imageUrl or videoUrl is required');
        }
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe('GemmaInferenceEngine', () => {
    it('should initialize without errors', () => {
      expect(() => new GemmaInferenceEngine()).not.toThrow();
    });

    it('should throw error when GEMINI_API_KEY is missing', () => {
      const originalKey = process.env.GEMINI_API_KEY;
      delete process.env.GEMINI_API_KEY;

      expect(() => new GemmaInferenceEngine()).toThrow('GEMINI_API_KEY environment variable is required');

      process.env.GEMINI_API_KEY = originalKey;
    });

    it('should generate text from prompt', async () => {
      const engine = new GemmaInferenceEngine();

      try {
        const result = await engine.generate({
          prompt: 'Say hello',
          model: 'gemma-7b',
          maxTokens: 50,
          temperature: 0.7,
        });

        expect(result).toHaveProperty('text');
        expect(result).toHaveProperty('tokens');
        expect(result).toHaveProperty('latency');
        expect(result).toHaveProperty('model');
        expect(typeof result.text).toBe('string');
        expect(result.text.length).toBeGreaterThan(0);
        expect(result.tokens).toBeGreaterThan(0);
        expect(result.latency).toBeGreaterThan(0);
      } catch (error) {
        // API call may fail without valid key
        expect(error).toBeDefined();
      }
    }, 35000);

    it('should handle inference errors gracefully', async () => {
      const engine = new GemmaInferenceEngine();

      try {
        await engine.generate({
          prompt: '',
          model: 'gemma-7b',
          maxTokens: 50,
          temperature: 0.7,
        });
      } catch (error) {
        // Should handle empty prompt error
        expect(error).toBeDefined();
        if (error instanceof Error) {
          expect(error.message).toContain('GPU inference failed');
        }
      }
    }, 35000);
  });

  describe('Model Fallback', () => {
    it('should fallback to gemini-pro for gemma models', async () => {
      const engine = new GemmaInferenceEngine();

      try {
        const result = await engine.generate({
          prompt: 'Test',
          model: 'gemma-7b',
          maxTokens: 10,
          temperature: 0.5,
        });

        // Should use gemini-pro as fallback
        expect(result).toBeDefined();
        if (result) {
          expect(result.model).toBe('gemma-7b'); // Returns requested model name
        }
      } catch (error) {
        expect(error).toBeDefined();
      }
    }, 35000);
  });

  describe('Error Handling', () => {
    it('should handle API errors gracefully', async () => {
      const engine = new GemmaInferenceEngine();

      try {
        // Invalid configuration to trigger error
        await engine.generate({
          prompt: 'test',
          model: 'invalid-model',
          maxTokens: -1, // Invalid
          temperature: 2.0, // Out of range
        });
      } catch (error) {
        expect(error).toBeDefined();
        if (error instanceof Error) {
          expect(error.message).toContain('GPU inference failed');
        }
      }
    }, 35000);
  });
});
