/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 */

'use client';

import { useEffect, useState } from 'react';

interface LoadingStateProps {
  estimatedTime?: number; // in seconds
}

const agents = [
  { name: 'Code Analysis', icon: '💻', description: 'Reviewing code quality & best practices' },
  { name: 'Innovation Check', icon: '💡', description: 'Assessing creativity & uniqueness' },
  { name: 'Documentation Review', icon: '📚', description: 'Analyzing README & documentation' },
  { name: 'Compliance Validation', icon: '✅', description: 'Verifying hackathon requirements' },
];

export default function LoadingState({ estimatedTime = 30 }: LoadingStateProps) {
  const [currentAgent, setCurrentAgent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(estimatedTime);

  useEffect(() => {
    // Cycle through agents
    const agentInterval = setInterval(() => {
      setCurrentAgent((prev) => (prev + 1) % agents.length);
    }, 3000);

    // Update progress bar
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return 95;
        return prev + 1;
      });
    }, (estimatedTime * 1000) / 95);

    // Update time remaining
    const timeInterval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) return 0;
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(agentInterval);
      clearInterval(progressInterval);
      clearInterval(timeInterval);
    };
  }, [estimatedTime]);

  const formatTime = (seconds: number): string => {
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="mt-8 animate-fadeIn rounded-lg border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 p-8 shadow-lg">
      {/* Header */}
      <div className="mb-6 text-center">
        <div className="mb-4 inline-block">
          <div className="relative h-16 w-16">
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-blue-200"></div>
            <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-blue-600"></div>
            <div className="absolute inset-2 animate-pulse rounded-full bg-blue-100"></div>
          </div>
        </div>
        <h3 className="mb-2 text-2xl font-bold text-gray-900">🤖 Analyzing Submission...</h3>
        <p className="text-sm text-gray-600">
          Our AI agents are evaluating your project across multiple criteria
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium text-gray-700">Overall Progress</span>
          <span className="text-gray-600">{progress}%</span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 text-center text-xs text-gray-500">
          Estimated time remaining: {formatTime(timeRemaining)}
        </div>
      </div>

      {/* Agent Status */}
      <div className="space-y-3">
        {agents.map((agent, index) => {
          const isActive = index === currentAgent;
          const isCompleted = index < currentAgent || progress >= 95;

          return (
            <div
              key={agent.name}
              className={`transform rounded-lg border p-4 transition-all duration-300 ${
                isActive
                  ? 'scale-105 border-blue-400 bg-blue-50 shadow-md'
                  : isCompleted
                    ? 'border-green-300 bg-green-50'
                    : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className={`text-2xl ${isActive ? 'animate-bounce' : ''}`}>
                    {agent.icon}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900">{agent.name}</p>
                    <p className="text-xs text-gray-600">{agent.description}</p>
                  </div>
                </div>
                <div>
                  {isCompleted ? (
                    <span className="text-2xl text-green-600">✓</span>
                  ) : isActive ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-600 border-t-transparent"></div>
                  ) : (
                    <span className="text-2xl text-gray-300">○</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Fun Facts */}
      <div className="mt-6 rounded-lg bg-white p-4">
        <p className="text-center text-sm text-gray-600">
          <span className="font-semibold">💡 Did you know?</span> Our multi-agent system uses Google
          Gemini and Gemma models running on Cloud Run with GPU acceleration!
        </p>
      </div>
    </div>
  );
}
