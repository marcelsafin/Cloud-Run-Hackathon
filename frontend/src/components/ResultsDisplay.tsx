/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 */

'use client';

interface ScoreBreakdown {
  code: number;
  innovation: number;
  documentation: number;
  compliance: number;
}

interface AnalysisDetails {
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
}

interface AnalysisResult {
  score: {
    total: number;
    breakdown: ScoreBreakdown;
  };
  details: AnalysisDetails;
}

interface ResultsDisplayProps {
  result: AnalysisResult;
}

export default function ResultsDisplay({ result }: ResultsDisplayProps) {
  const getScoreColor = (score: number): string => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-blue-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number): string => {
    if (score >= 90) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Fair';
    return 'Needs Improvement';
  };

  return (
    <div className="mt-8 animate-fadeIn rounded-lg border border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 p-6 shadow-lg">
      <h3 className="mb-6 text-3xl font-bold text-gray-900">📊 Analysis Results</h3>

      {/* Overall Score */}
      <div className="mb-8 rounded-lg bg-white p-6 shadow-md">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <span className="text-lg font-semibold text-gray-700">Overall Score</span>
            <p className="text-sm text-gray-500">{getScoreLabel(result.score.total)}</p>
          </div>
          <span className={`text-5xl font-bold ${getScoreColor(result.score.total)}`}>
            {result.score.total}/100
          </span>
        </div>
        <div className="h-6 w-full overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-1000 ease-out"
            style={{ width: `${result.score.total}%` }}
          />
        </div>
      </div>

      {/* Score Breakdown */}
      <div className="mb-8">
        <h4 className="mb-4 text-xl font-semibold text-gray-900">Category Scores</h4>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <ScoreCard
            title="Code Quality"
            score={result.score.breakdown.code}
            icon="💻"
            color="blue"
          />
          <ScoreCard
            title="Innovation"
            score={result.score.breakdown.innovation}
            icon="💡"
            color="purple"
          />
          <ScoreCard
            title="Documentation"
            score={result.score.breakdown.documentation}
            icon="📚"
            color="green"
          />
          <ScoreCard
            title="Compliance"
            score={result.score.breakdown.compliance}
            icon="✅"
            color="orange"
          />
        </div>
      </div>

      {/* Detailed Feedback */}
      {result.details && (
        <div className="space-y-6">
          <h4 className="text-xl font-semibold text-gray-900">Detailed Feedback</h4>

          {result.details.code && (
            <FeedbackSection
              title="Code Quality"
              icon="💻"
              color="blue"
              data={result.details.code}
            />
          )}

          {result.details.innovation && (
            <FeedbackSection
              title="Innovation"
              icon="💡"
              color="purple"
              data={result.details.innovation}
            />
          )}

          {result.details.documentation && (
            <FeedbackSection
              title="Documentation"
              icon="📚"
              color="green"
              data={result.details.documentation}
            />
          )}

          {result.details.compliance && (
            <FeedbackSection
              title="Compliance"
              icon="✅"
              color="orange"
              data={result.details.compliance}
            />
          )}
        </div>
      )}
    </div>
  );
}

function ScoreCard({
  title,
  score,
  icon,
  color,
}: {
  title: string;
  score: number;
  icon: string;
  color: string;
}) {
  const colorClasses = {
    blue: {
      gradient: 'from-blue-500 to-blue-600',
      bg: 'bg-blue-50',
      border: 'border-blue-200',
    },
    purple: {
      gradient: 'from-purple-500 to-purple-600',
      bg: 'bg-purple-50',
      border: 'border-purple-200',
    },
    green: {
      gradient: 'from-green-500 to-green-600',
      bg: 'bg-green-50',
      border: 'border-green-200',
    },
    orange: {
      gradient: 'from-orange-500 to-orange-600',
      bg: 'bg-orange-50',
      border: 'border-orange-200',
    },
  };

  const colors = colorClasses[color as keyof typeof colorClasses];

  return (
    <div
      className={`transform rounded-lg border ${colors.border} ${colors.bg} p-4 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md`}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-2xl">{icon}</span>
        <p
          className={`bg-gradient-to-r text-3xl font-bold ${colors.gradient} bg-clip-text text-transparent`}
        >
          {score}
        </p>
      </div>
      <p className="text-sm font-medium text-gray-700">{title}</p>
    </div>
  );
}

function FeedbackSection({
  title,
  icon,
  color,
  data,
}: {
  title: string;
  icon: string;
  color: string;
  data: {
    strengths?: string[];
    weaknesses?: string[];
    recommendations?: string[];
  };
}) {
  const colorClasses = {
    blue: 'border-blue-200 bg-blue-50',
    purple: 'border-purple-200 bg-purple-50',
    green: 'border-green-200 bg-green-50',
    orange: 'border-orange-200 bg-orange-50',
  };

  return (
    <div className={`rounded-lg border ${colorClasses[color as keyof typeof colorClasses]} p-6`}>
      <h5 className="mb-4 flex items-center text-lg font-semibold text-gray-900">
        <span className="mr-2 text-2xl">{icon}</span>
        {title}
      </h5>

      <div className="space-y-4">
        {data.strengths && data.strengths.length > 0 && (
          <div>
            <h6 className="mb-2 font-semibold text-green-700">✨ Strengths</h6>
            <ul className="ml-5 list-disc space-y-1">
              {data.strengths.map((strength, idx) => (
                <li key={idx} className="text-sm text-gray-700">
                  {strength}
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.weaknesses && data.weaknesses.length > 0 && (
          <div>
            <h6 className="mb-2 font-semibold text-red-700">⚠️ Areas for Improvement</h6>
            <ul className="ml-5 list-disc space-y-1">
              {data.weaknesses.map((weakness, idx) => (
                <li key={idx} className="text-sm text-gray-700">
                  {weakness}
                </li>
              ))}
            </ul>
          </div>
        )}

        {data.recommendations && data.recommendations.length > 0 && (
          <div>
            <h6 className="mb-2 font-semibold text-blue-700">💡 Recommendations</h6>
            <ul className="ml-5 list-disc space-y-1">
              {data.recommendations.map((recommendation, idx) => (
                <li key={idx} className="text-sm text-gray-700">
                  {recommendation}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
