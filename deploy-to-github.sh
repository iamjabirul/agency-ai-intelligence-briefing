#!/bin/bash

###############################################################################
# 🚀 AUTOMATED DEPLOYMENT TO GITHUB ACTIONS
#
# This script:
# 1. Initializes git repo
# 2. Commits all files
# 3. Pushes to GitHub
# 4. Displays instructions for adding secrets
###############################################################################

set -e  # Exit on error

echo ""
echo "═══════════════════════════════════════════════════════════════"
echo "🚀 AGENCY AI INTELLIGENCE — GITHUB ACTIONS DEPLOYMENT"
echo "═══════════════════════════════════════════════════════════════"
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install git first."
    exit 1
fi

# Get GitHub username
read -p "👤 Enter your GitHub username: " GITHUB_USERNAME

if [ -z "$GITHUB_USERNAME" ]; then
    echo "❌ GitHub username is required."
    exit 1
fi

REPO_NAME="agency-ai-intelligence-briefing"
REPO_URL="https://github.com/$GITHUB_USERNAME/$REPO_NAME.git"

echo ""
echo "📋 Configuration:"
echo "   GitHub Username: $GITHUB_USERNAME"
echo "   Repository: $REPO_NAME"
echo "   URL: $REPO_URL"
echo ""

# Configure git (local only)
echo "🔧 Configuring git..."
git config --local user.name "Agency AI Intelligence" 2>/dev/null || true
git config --local user.email "noreply@agencyaiintelligence.com" 2>/dev/null || true

# Initialize git repo if not already
if [ ! -d ".git" ]; then
    echo "📥 Initializing git repository..."
    git init
    git branch -M main
else
    echo "✅ Git repository already initialized"
fi

# Add all files
echo "📦 Staging files..."
git add -A

# Check if there are changes to commit
if git diff --cached --quiet; then
    echo "ℹ️  No changes to commit"
else
    # Commit
    echo "💾 Creating commit..."
    git commit -m "🚀 Agency AI Intelligence automation - Deploy to GitHub Actions

- Daily briefing automation (12:00 PM UTC)
- AI news search + reel script generation
- Interactive HTML carousels
- PNG export (1080x1350px, Instagram-ready)
- Email delivery via Brevo API

Run GitHub Actions to enable daily scheduling."
    echo "✅ Commit created"
fi

# Check if remote already exists
if git remote get-url origin &> /dev/null; then
    echo "✅ Remote origin already configured"
    CURRENT_URL=$(git remote get-url origin)
    echo "   Current URL: $CURRENT_URL"

    # Check if it matches
    if [ "$CURRENT_URL" != "$REPO_URL" ]; then
        read -p "   Update to new URL? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            git remote remove origin
            git remote add origin "$REPO_URL"
            echo "✅ Remote updated"
        fi
    fi
else
    echo "🔗 Adding remote origin..."
    git remote add origin "$REPO_URL"
    echo "✅ Remote added"
fi

# Push to GitHub
echo ""
echo "📤 Pushing to GitHub..."
echo "   Note: You may be prompted for GitHub credentials"
echo ""

if git push -u origin main 2>&1; then
    echo ""
    echo "✅ Code pushed to GitHub successfully!"
else
    echo ""
    echo "❌ Push failed. Please check:"
    echo "   1. Repository exists on GitHub"
    echo "   2. You have push permissions"
    echo "   3. Your credentials are correct"
    exit 1
fi

echo ""
echo "═══════════════════════════════════════════════════════════════"
echo "📋 NEXT STEPS"
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo "1️⃣  Add Secrets to GitHub"
echo "   Go to: https://github.com/$GITHUB_USERNAME/$REPO_NAME/settings/secrets/actions"
echo ""
echo "   Add these 3 secrets:"
echo "   ├─ BREVO_API_KEY"
echo "   │  Value: (your Brevo key)
echo "   ├─ ANTHROPIC_API_KEY"
echo "   │  Value: (Get from https://console.anthropic.com/)"
echo "   └─ RECIPIENT_EMAIL"
echo "      Value: iamjabirul@gmail.com"
echo ""
echo "2️⃣  Verify Workflow"
echo "   Go to: https://github.com/$GITHUB_USERNAME/$REPO_NAME/actions"
echo "   You should see: '📰 Daily Agency AI Intelligence Briefing'"
echo ""
echo "3️⃣  Test Immediately"
echo "   Click the workflow → 'Run workflow' → 'Run workflow'"
echo "   Check your email in 1-2 minutes"
echo ""
echo "4️⃣  Automate"
echo "   Once secrets are added, the workflow runs automatically"
echo "   every day at 12:00 PM UTC"
echo ""
echo "═══════════════════════════════════════════════════════════════"
echo "✅ DEPLOYMENT COMPLETE"
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo "🎯 Your GitHub repo:"
echo "   $REPO_URL"
echo ""
echo "📧 First briefing arrives: TODAY at 12:00 PM UTC"
echo "   (or sooner if you trigger it manually)"
echo ""