/**
 * Copyright 2025 Marcel Safin
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AgentResult {
  score: number;
  strengths?: string[];
  gaps?: string[];
  improvements?: string[];
  feedback?: string;
  details?: string;
  agent: string;
  recommendations?: string[];
  met?: string[];
  missing?: string[];
  highlights?: string[];
  uniqueFeatures?: string[];
  status?: string;
  assessment?: string;
}
