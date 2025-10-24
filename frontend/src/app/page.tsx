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

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          🤖 AI Submission Analyzer
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Cloud Run Hackathon - Multi-Agent Analysis Platform
        </p>
        <div className="bg-blue-50 p-6 rounded-lg">
          <p className="text-sm text-gray-700">
            Powered by Google Gemini, Gemma & Agent Development Kit
          </p>
        </div>
      </div>
    </main>
  )
}
