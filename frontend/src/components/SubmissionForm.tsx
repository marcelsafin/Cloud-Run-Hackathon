/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 */

'use client';

import { useState } from 'react';
import LoadingState from './LoadingState';
import ResultsDisplay from './ResultsDisplay';

interface SubmissionFormData {
  repositoryUrl: string;
  projectName: string;
  description: string;
  category: string;
  demoVideoUrl?: string;
}

const MAX_DESCRIPTION_LENGTH = 500;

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
    code?: {
      strengths?: string[];
      weaknesses?: string[];
      recommendations?: string[];
    };
    innovation?: {
      strengths?: string[];
      weaknesses?: string[];
      recommendations?: string[];
    };
    documentation?: {
      strengths?: string[];
      weaknesses?: string[];
      recommendations?: string[];
    };
    compliance?: {
      strengths?: string[];
      weaknesses?: string[];
      recommendations?: string[];
    };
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
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    // Validate GitHub URL
    const githubUrlPattern = /^https:\/\/(www\.)?github\.com\/[\w-]+\/[\w.-]+\/?$/;
    if (!formData.repositoryUrl) {
      errors.repositoryUrl = 'Repository URL is required';
    } else if (!githubUrlPattern.test(formData.repositoryUrl)) {
      errors.repositoryUrl =
        'Invalid GitHub URL format. Expected: https://github.com/username/repo';
    }

    // Validate Project Name
    if (!formData.projectName.trim()) {
      errors.projectName = 'Project name is required';
    } else if (formData.projectName.trim().length < 3) {
      errors.projectName = 'Project name must be at least 3 characters';
    }

    // Validate Description
    if (!formData.description.trim()) {
      errors.description = 'Project description is required';
    } else if (formData.description.trim().length < 20) {
      errors.description = 'Description must be at least 20 characters';
    }

    // Validate Demo Video URL (if provided)
    if (formData.demoVideoUrl && formData.demoVideoUrl.trim()) {
      const videoUrlPattern = /^https:\/\/(www\.)?(youtube\.com|youtu\.be|vimeo\.com)/;
      if (!videoUrlPattern.test(formData.demoVideoUrl)) {
        errors.demoVideoUrl = 'Invalid video URL. Supported: YouTube, Vimeo';
      }
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setShowSuccess(false);

    // Validate form
    if (!validateForm()) {
      return;
    }

    setLoading(true);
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
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `Analysis failed with status ${response.status}`
        );
      }

      const data = await response.json();
      setResult(data);
      setShowSuccess(true);

      // Scroll to results
      setTimeout(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear validation error for this field
    if (validationErrors[name]) {
      setValidationErrors({
        ...validationErrors,
        [name]: '',
      });
    }
  };

  const handleReset = () => {
    setFormData({
      repositoryUrl: '',
      projectName: '',
      description: '',
      category: 'ai-agents',
      demoVideoUrl: '',
    });
    setResult(null);
    setError(null);
    setValidationErrors({});
    setShowSuccess(false);
  };

  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="rounded-lg bg-white p-8 shadow-lg transition-all duration-300">
        <h2 className="mb-6 text-3xl font-bold text-gray-900">
          Submit Your Cloud Run Hackathon Project
        </h2>

        {/* Success Message */}
        {showSuccess && !loading && (
          <div className="mb-6 animate-fadeIn rounded-md border border-green-200 bg-green-50 p-4">
            <div className="flex items-center">
              <span className="mr-3 text-2xl">✅</span>
              <p className="font-medium text-green-800">
                Analysis complete! Check your results below.
              </p>
            </div>
          </div>
        )}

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
              disabled={loading}
              value={formData.repositoryUrl}
              onChange={handleChange}
              placeholder="https://github.com/username/repo"
              className={`w-full rounded-md border px-4 py-3 transition-all focus:border-transparent focus:ring-2 ${
                validationErrors.repositoryUrl
                  ? 'border-red-300 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              } ${loading ? 'cursor-not-allowed bg-gray-100' : ''}`}
            />
            {validationErrors.repositoryUrl && (
              <p className="mt-1 text-sm text-red-600">{validationErrors.repositoryUrl}</p>
            )}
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
              disabled={loading}
              value={formData.projectName}
              onChange={handleChange}
              placeholder="My Awesome Cloud Run Project"
              className={`w-full rounded-md border px-4 py-3 transition-all focus:border-transparent focus:ring-2 ${
                validationErrors.projectName
                  ? 'border-red-300 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              } ${loading ? 'cursor-not-allowed bg-gray-100' : ''}`}
            />
            {validationErrors.projectName && (
              <p className="mt-1 text-sm text-red-600">{validationErrors.projectName}</p>
            )}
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
              disabled={loading}
              value={formData.description}
              onChange={handleChange}
              rows={4}
              placeholder="Describe your project, what it does, and what makes it unique..."
              className={`w-full rounded-md border px-4 py-3 transition-all focus:border-transparent focus:ring-2 ${
                validationErrors.description
                  ? 'border-red-300 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              } ${loading ? 'cursor-not-allowed bg-gray-100' : ''}`}
            />
            {validationErrors.description && (
              <p className="mt-1 text-sm text-red-600">{validationErrors.description}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              {formData.description.length}/{MAX_DESCRIPTION_LENGTH} characters
            </p>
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
              disabled={loading}
              value={formData.category}
              onChange={handleChange}
              className={`w-full rounded-md border border-gray-300 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-blue-500 ${
                loading ? 'cursor-not-allowed bg-gray-100' : ''
              }`}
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
              disabled={loading}
              value={formData.demoVideoUrl}
              onChange={handleChange}
              placeholder="https://youtube.com/watch?v=..."
              className={`w-full rounded-md border px-4 py-3 transition-all focus:border-transparent focus:ring-2 ${
                validationErrors.demoVideoUrl
                  ? 'border-red-300 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              } ${loading ? 'cursor-not-allowed bg-gray-100' : ''}`}
            />
            {validationErrors.demoVideoUrl && (
              <p className="mt-1 text-sm text-red-600">{validationErrors.demoVideoUrl}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 rounded-md px-6 py-4 text-lg font-semibold text-white transition-all duration-200 ${
                loading
                  ? 'cursor-not-allowed bg-gray-400'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 active:scale-95'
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
                '🚀 Analyze Submission'
              )}
            </button>

            {result && !loading && (
              <button
                type="button"
                onClick={handleReset}
                className="rounded-md border border-gray-300 px-6 py-4 text-lg font-semibold text-gray-700 transition-all duration-200 hover:bg-gray-50 active:scale-95"
              >
                New Analysis
              </button>
            )}
          </div>
        </form>

        {/* Error Display */}
        {error && (
          <div className="mt-6 animate-fadeIn rounded-md border border-red-200 bg-red-50 p-4">
            <div className="flex items-start">
              <span className="mr-3 text-2xl">❌</span>
              <div>
                <p className="font-semibold text-red-800">Error</p>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Loading State */}
      {loading && <LoadingState estimatedTime={30} />}

      {/* Results Display */}
      {result && !loading && <ResultsDisplay result={result} />}
    </div>
  );
}
