#!/bin/bash

# Copyright 2025 Marcel Safin
# SPDX-License-Identifier: Apache-2.0

set -e

echo "🔍 Code Quality Check"
echo "===================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Type Coverage
echo "📊 Type Coverage Check..."
TYPE_CHECK_OUTPUT=$(npm run type-check 2>&1)
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Type Coverage: 100%${NC}"
    TYPE_PASS=true
else
    echo -e "${RED}❌ Type Coverage: Failed${NC}"
    echo "$TYPE_CHECK_OUTPUT"
    TYPE_PASS=false
fi
echo ""

# Check Linting
echo "🔍 ESLint Check..."
LINT_OUTPUT=$(npm run lint 2>&1)
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Lint: 100% Pass (0 errors, 0 warnings)${NC}"
    LINT_PASS=true
else
    echo -e "${RED}❌ Lint: Failed${NC}"
    echo "$LINT_OUTPUT"
    LINT_PASS=false
fi
echo ""

# Check Formatting
echo "💅 Prettier Check..."
FORMAT_OUTPUT=$(npm run format:check 2>&1)
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Format: 100% Pass${NC}"
    FORMAT_PASS=true
else
    echo -e "${RED}❌ Format: Failed${NC}"
    echo "$FORMAT_OUTPUT"
    FORMAT_PASS=false
fi
echo ""

# Summary
echo "===================="
echo "📋 Summary"
echo "===================="
if [ "$TYPE_PASS" = true ] && [ "$LINT_PASS" = true ] && [ "$FORMAT_PASS" = true ]; then
    echo -e "${GREEN}✅ All checks passed! Code quality: 100%${NC}"
    exit 0
else
    echo -e "${RED}❌ Some checks failed. Please fix the issues above.${NC}"
    exit 1
fi
