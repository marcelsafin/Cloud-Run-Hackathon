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

import SubmissionForm from '@/components/SubmissionForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-5xl font-bold text-transparent">
          🤖 AI Submission Analyzer
        </h1>
        <p className="mb-2 text-xl text-gray-600">
          Cloud Run Hackathon - Multi-Agent Analysis Platform
        </p>
        <p className="text-sm text-gray-500">
          Powered by Google Gemini, Gemma & Agent Development Kit
        </p>
      </div>

      {/* Submission Form */}
      <SubmissionForm />

      {/* Footer */}
      <div className="mt-12 text-center text-sm text-gray-500">
        <p>Built with Next.js, Express, and deployed on Google Cloud Run</p>
      </div>
    </main>
  );
}
