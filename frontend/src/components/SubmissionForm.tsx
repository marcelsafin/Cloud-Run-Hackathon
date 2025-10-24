/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 */

'use client';

import { useState } from 'react';

interface SubmissionFormData {
  repositoryUrl: string;
  projectName: string;
  description: string;
  category: string;
  demoVideoUrl?: string;
}

interface AnalysisResult {
  score: {
    total: number;
    breakdown: {
      code: number;
      innovation: number;
      documentation: number;
      compliance: number;
    };
  };
  details: {
    code?: unknown;
    innovation?: unknown;
    documentation?: unknown;
    compliance?: unknown;
  };
}

export default function SubmissionForm() {
  const [formData, setFormData] = useState<SubmissionFormData>({
    repositoryUrl: '',
    projectName: '',
    description: '',
    category: 'ai-agents',
    demoVideoUrl: '',
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Call backend API
      const response = await fetch('/api/submissions/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="rounded-lg bg-white p-8 shadow-lg">
        <h2 className="mb-6 text-3xl font-bold text-gray-900">
          Submit Your Cloud Run Hackathon Project
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Repository URL */}
          <div>
            <label htmlFor="repositoryUrl" className="mb-2 block text-sm font-medium text-gray-700">
              GitHub Repository URL *
            </label>
            <input
              type="url"
              id="repositoryUrl"
              name="repositoryUrl"
              required
              value={formData.repositoryUrl}
              onChange={handleChange}
              placeholder="https://github.com/username/repo"
              className="w-full rounded-md border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Project Name */}
          <div>
            <label htmlFor="projectName" className="mb-2 block text-sm font-medium text-gray-700">
              Project Name *
            </label>
            <input
              type="text"
              id="projectName"
              name="projectName"
              required
              value={formData.projectName}
              onChange={handleChange}
              placeholder="My Awesome Cloud Run Project"
              className="w-full rounded-md border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-medium text-gray-700">
              Project Description *
            </label>
            <textarea
              id="description"
              name="description"
              required
              value={formData.description}
              onChange={handleChange}
              rows={4}
              placeholder="Describe your project, what it does, and what makes it unique..."
              className="w-full rounded-md border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="mb-2 block text-sm font-medium text-gray-700">
              Category *
            </label>
            <select
              id="category"
              name="category"
              required
              value={formData.category}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-blue-500"
            >
              <option value="ai-agents">AI Agents</option>
              <option value="ai-studio">AI Studio</option>
              <option value="gpu">GPU Acceleration</option>
            </select>
          </div>

          {/* Demo Video URL */}
          <div>
            <label htmlFor="demoVideoUrl" className="mb-2 block text-sm font-medium text-gray-700">
              Demo Video URL (Optional)
            </label>
            <input
              type="url"
              id="demoVideoUrl"
              name="demoVideoUrl"
              value={formData.demoVideoUrl}
              onChange={handleChange}
              placeholder="https://youtube.com/watch?v=..."
              className="w-full rounded-md border border-gray-300 px-4 py-3 focus:border-transparent focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full rounded-md px-6 py-4 text-lg font-semibold text-white transition-colors ${
              loading
                ? 'cursor-not-allowed bg-gray-400'
                : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="mr-3 h-5 w-5 animate-spin" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Analyzing...
              </span>
            ) : (
              'Analyze Submission'
            )}
          </button>
        </form>

        {/* Error Display */}
        {error && (
          <div className="mt-6 rounded-md border border-red-200 bg-red-50 p-4">
            <p className="font-medium text-red-800">Error: {error}</p>
          </div>
        )}

        {/* Results Display */}
        {result && (
          <div className="mt-8 rounded-lg border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 p-6">
            <h3 className="mb-4 text-2xl font-bold text-gray-900">Analysis Results</h3>

            {/* Overall Score */}
            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-lg font-semibold text-gray-700">Overall Score</span>
                <span className="text-4xl font-bold text-blue-600">{result.score.total}/100</span>
              </div>
              <div className="h-4 w-full rounded-full bg-gray-200">
                <div
                  className="h-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500"
                  style={{ width: `${result.score.total}%` }}
                />
              </div>
            </div>

            {/* Breakdown */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <ScoreCard title="Code Quality" score={result.score.breakdown.code} color="blue" />
              <ScoreCard
                title="Innovation"
                score={result.score.breakdown.innovation}
                color="purple"
              />
              <ScoreCard
                title="Documentation"
                score={result.score.breakdown.documentation}
                color="green"
              />
              <ScoreCard
                title="Compliance"
                score={result.score.breakdown.compliance}
                color="orange"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ScoreCard({ title, score, color }: { title: string; score: number; color: string }) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600',
  };

  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <p className="mb-1 text-sm text-gray-600">{title}</p>
      <p
        className={`bg-gradient-to-r text-2xl font-bold ${colorClasses[color as keyof typeof colorClasses]} bg-clip-text text-transparent`}
      >
        {score}/100
      </p>
    </div>
  );
}
