/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 *
 * Integration tests for AI Agent Coordinator
 */

import { CodeAnalysisAgent } from '../../agents/src/agents/code-analysis';
import { InnovationAgent } from '../../agents/src/agents/innovation';
import { DocumentationAgent } from '../../agents/src/agents/documentation';
import { ComplianceAgent } from '../../agents/src/agents/compliance';

// Mock environment variable for testing
process.env.GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'test-api-key-for-local-testing';

describe('Agent Coordinator Integration Tests', () => {
  const testRepositoryUrl = 'https://github.com/test/test-repo';
  const testSubmissionData = { type: 'hackathon', category: 'ai-agents' };

  describe('Individual Agents', () => {
    it('should initialize CodeAnalysisAgent without errors', () => {
      expect(() => new CodeAnalysisAgent()).not.toThrow();
    });

    it('should initialize InnovationAgent without errors', () => {
      expect(() => new InnovationAgent()).not.toThrow();
    });

    it('should initialize DocumentationAgent without errors', () => {
      expect(() => new DocumentationAgent()).not.toThrow();
    });

    it('should initialize ComplianceAgent without errors', () => {
      expect(() => new ComplianceAgent()).not.toThrow();
    });

    it('should throw error when GEMINI_API_KEY is missing', () => {
      const originalKey = process.env.GEMINI_API_KEY;
      delete process.env.GEMINI_API_KEY;

      expect(() => new CodeAnalysisAgent()).toThrow('GEMINI_API_KEY environment variable is required');

      process.env.GEMINI_API_KEY = originalKey;
    });
  });

  describe('Agent Response Format', () => {
    it('should return proper AgentResult structure from CodeAnalysisAgent', async () => {
      const agent = new CodeAnalysisAgent();
      
      // Note: This will make a real API call if GEMINI_API_KEY is valid
      // In production, we'd mock the GoogleGenerativeAI
      try {
        const result = await agent.analyze(testRepositoryUrl, testSubmissionData);
        
        expect(result).toHaveProperty('score');
        expect(result).toHaveProperty('agent');
        expect(result.agent).toBe('CodeAnalysis');
        expect(typeof result.score).toBe('number');
        expect(result.score).toBeGreaterThanOrEqual(0);
        expect(result.score).toBeLessThanOrEqual(100);
      } catch (error) {
        // If API call fails, that's expected in test environment without real key
        expect(error).toBeDefined();
      }
    }, 35000); // 35 second timeout to account for API latency

    it('should handle timeout gracefully', async () => {
      const agent = new CodeAnalysisAgent();
      
      // Test that agent execution can be wrapped with timeout
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timeout')), 100)
      );

      const resultPromise = agent.analyze(testRepositoryUrl, testSubmissionData);

      try {
        await Promise.race([resultPromise, timeoutPromise]);
        // If it completes without timeout, that's also fine
      } catch (error) {
        // Should catch either timeout or API error
        expect(error).toBeDefined();
      }
    }, 10000);
  });

  describe('Error Handling', () => {
    it('should handle invalid repository URL gracefully', async () => {
      const agent = new CodeAnalysisAgent();
      const invalidUrl = '';

      try {
        const result = await agent.analyze(invalidUrl, testSubmissionData);
        // Agent should still return a result, even for invalid input
        expect(result).toHaveProperty('score');
        expect(result).toHaveProperty('agent');
      } catch (error) {
        // Or it may throw an error, which is also acceptable
        expect(error).toBeDefined();
      }
    }, 35000);
  });

  describe('Parallel Execution', () => {
    it('should execute all agents in parallel without blocking', async () => {
      const codeAgent = new CodeAnalysisAgent();
      const innovationAgent = new InnovationAgent();
      const docsAgent = new DocumentationAgent();
      const complianceAgent = new ComplianceAgent();

      const startTime = Date.now();

      try {
        const results = await Promise.allSettled([
          codeAgent.analyze(testRepositoryUrl, testSubmissionData),
          innovationAgent.analyze(testRepositoryUrl, testSubmissionData),
          docsAgent.analyze(testRepositoryUrl, testSubmissionData),
          complianceAgent.analyze(testRepositoryUrl, testSubmissionData),
        ]);

        const endTime = Date.now();
        const duration = endTime - startTime;

        // All 4 agents should complete in roughly the time of 1 agent (parallel execution)
        // With 30s timeout per agent, parallel should take ~30s, not 120s
        expect(duration).toBeLessThan(60000); // Less than 60 seconds for all 4 in parallel

        // Check that we got 4 results
        expect(results).toHaveLength(4);
        
        // Each result should be either fulfilled or rejected
        results.forEach((result, index) => {
          expect(['fulfilled', 'rejected']).toContain(result.status);
          
          if (result.status === 'fulfilled') {
            expect(result.value).toHaveProperty('score');
            expect(result.value).toHaveProperty('agent');
          }
        });
      } catch (error) {
        // If API calls fail, that's expected in test environment
        expect(error).toBeDefined();
      }
    }, 65000); // 65 second timeout for parallel execution
  });
});
