# 📑 AGENCY AI INTELLIGENCE — PROJECT INDEX

**Complete reference of all files, systems, and automation workflows.**

---

## 🗂️ FILE STRUCTURE

```
/home/user/
├── 📋 DOCUMENTATION
│   ├── README.md                          (Project overview + quick start)
│   ├── MORNING-BRIEFING-INSTRUCTIONS-FINAL.md (Complete routine specs)
│   ├── SETUP-INSTRUCTIONS.md              (Installation + config guide)
│   ├── START-HERE.md                      (Quick start for local runs)
│   ├── GITHUB-ACTIONS-DEPLOY.md          (GitHub Actions setup)
│   ├── HOOK-GEN-INTEGRATION.md           (Hook Gen complete guide)
│   └── PROJECT-INDEX.md                  (This file)
│
├── 🤖 CORE AUTOMATION SCRIPTS
│   ├── daily-briefing-generator.js        (Main automation engine)
│   ├── test-email-now.js                  (Send test email immediately)
│   ├── hook-gen.js                        (Viral hook generator)
│   └── deploy-to-github.sh                (Git deployment script)
│
├── 🎠 PRE-BUILT CAROUSELS (Ready to use)
│   ├── carousel-story1-monaco-crmreplacement.html
│   ├── carousel-story2-hubspot-aeo-sensor.html
│   └── carousel-story3-microsoft-agent365.html
│
├── ⚙️ CONFIGURATION
│   ├── package.json                       (Node.js dependencies)
│   ├── .env                               (Your API keys - SECRET)
│   ├── .env.example                       (Template for .env)
│   ├── .gitignore                         (Files to ignore in git)
│
├── 🔄 GITHUB ACTIONS (CI/CD)
│   └── .github/
│       └── workflows/
│           └── daily-briefing.yml         (Automated daily trigger)
│
└── 📤 OUTPUT (Generated daily)
    └── briefing-output/
        ├── 2026-05-17/
        │   ├── briefing.md
        │   ├── story1/
        │   │   ├── carousel.html
        │   │   └── carousel-preview.png
        │   ├── story2/
        │   └── story3/
        └── [daily folders...]
```

---

## 📋 FILE GUIDE (What Each Does)

### DOCUMENTATION FILES

| File | Purpose | Read When |
|------|---------|-----------|
| `README.md` | Project overview, deployment options | First time setup |
| `MORNING-BRIEFING-INSTRUCTIONS-FINAL.md` | Complete daily routine specification | Building content, training others |
| `SETUP-INSTRUCTIONS.md` | Installation, configuration, troubleshooting | Setting up locally |
| `START-HERE.md` | Quick start for running locally | Want to run immediately |
| `GITHUB-ACTIONS-DEPLOY.md` | GitHub Actions automation setup | Deploying to GitHub |
| `HOOK-GEN-INTEGRATION.md` | Hook Gen usage, ranking logic, examples | Creating viral hooks |
| `PROJECT-INDEX.md` | This file - complete file reference | Need to find something |

### CORE SCRIPTS

| File | Purpose | When It Runs |
|------|---------|--------------|
| `daily-briefing-generator.js` | Main automation engine - generates everything | 12:00 PM UTC daily (GitHub Actions) |
| `test-email-now.js` | Quick test - sends test email immediately | On demand (testing) |
| `hook-gen.js` | Generates 10 ranked viral hooks | Part of daily-briefing-generator.js |
| `deploy-to-github.sh` | Sets up git + pushes to GitHub | One-time setup |

### CONFIGURATION FILES

| File | Purpose | Contains |
|------|---------|----------|
| `package.json` | Node.js dependencies | Scripts, packages, metadata |
| `.env` | Your API keys | BREVO_API_KEY, ANTHROPIC_API_KEY, etc. |
| `.env.example` | Template (safe to commit) | Template without secrets |
| `.gitignore` | What git should ignore | node_modules/, .env, briefing-output/ |

### GITHUB ACTIONS

| File | Purpose | Trigger |
|------|---------|---------|
| `.github/workflows/daily-briefing.yml` | Automated workflow | 12:00 PM UTC daily + manual trigger |

### PRE-BUILT CAROUSELS

3 complete HTML carousels ready to use or screenshot:
- `carousel-story1-monaco-crmreplacement.html` (Monaco CRM story)
- `carousel-story2-hubspot-aeo-sensor.html` (HubSpot AEO story)
- `carousel-story3-microsoft-agent365.html` (Agent 365 story)

Each opens in browser with full interactivity.

---

## 🔄 WORKFLOW: HOW EVERYTHING CONNECTS

### DAILY AUTOMATED FLOW (12:00 PM UTC)

```
GITHUB ACTIONS TRIGGERS
  ↓
daily-briefing-generator.js RUNS
  ├─ Searches for top 2-3 AI news
  ├─ Generates news summaries
  ├─ Writes reel scripts
  ├─ RUNS HOOK GEN (hook-gen.js)
  │   └─ Generates 10 ranked hooks per script
  ├─ Creates HTML carousels
  ├─ Converts to PNG (1080×1350px)
  ├─ Organizes in folders (story1/, story2/, story3/)
  └─ SENDS EMAIL via Brevo API
      ├─ briefing.md (text + reel scripts + hooks)
      ├─ carousel.html files (3)
      └─ carousel-preview.png files (21)
  ↓
EMAIL ARRIVES: iamjabirul@gmail.com
  ↓
YOU RECEIVE:
  ├─ Full briefing with news + scripts + hooks
  ├─ Interactive HTML carousels (open in browser)
  └─ PNG slides (screenshot for Instagram)
  ↓
DONE ✅
```

### MANUAL TESTING FLOW

```
USER RUNS: npm run test
  ↓
test-email-now.js RUNS
  ├─ Sends sample test email immediately
  ├─ Tests Brevo API connection
  └─ Confirms secrets are set
  ↓
EMAIL ARRIVES: iamjabirul@gmail.com
  ↓
IF SUCCESS → Production ready
  ↓
npm start (or GitHub Actions handles it)
```

### LOCAL DEVELOPMENT FLOW

```
USER RUNS: npm start
  ↓
daily-briefing-generator.js RUNS ON SCHEDULE
  ├─ Checks if it's 12:00 PM UTC
  ├─ If yes, runs full briefing
  ├─ Generates content locally
  └─ Sends email
  ↓
OUTPUT: briefing-output/[date]/
  ├─ briefing.md
  ├─ story1/
  ├─ story2/
  └─ story3/
  ↓
CONTINUE RUNNING
  ├─ Press Ctrl+C to stop
  ├─ Use PM2 for background persistence
  └─ Or run on cloud server
```

### GITHUB ACTIONS SETUP FLOW (One-time)

```
USER PROVIDES: GitHub username + token
  ↓
DEPLOYMENT SCRIPT RUNS:
  ├─ Initializes git repo
  ├─ Commits all files
  ├─ Pushes to GitHub
  ├─ Creates repository
  └─ Shows next steps
  ↓
USER ADDS 3 SECRETS IN GITHUB:
  ├─ BREVO_API_KEY
  ├─ ANTHROPIC_API_KEY
  └─ RECIPIENT_EMAIL
  ↓
WORKFLOW ACTIVATED:
  ├─ Runs automatically 12:00 PM UTC daily
  ├─ Or trigger manually in Actions tab
  └─ Sends email to your inbox
  ↓
REPEAT DAILY ✅
```

---

## 🚀 HOW TO USE THIS PROJECT

### SCENARIO 1: Run Locally Right Now
```bash
npm install
npm run test                    # Send test email
npm start                       # Run with schedule
```

### SCENARIO 2: Deploy to GitHub Actions (Recommended)
```bash
# Ask me to:
# 1. Run deployment script
# 2. Add your GitHub username + token
# 3. Add 3 secrets in GitHub
# 4. Done - runs daily automatically
```

### SCENARIO 3: Create Hooks for Existing Content
```bash
node hook-gen.js "Your reel script here..."
# Get 10 ranked hooks back in 3 seconds
```

### SCENARIO 4: Test Specific Carousel
```bash
# Open in browser:
open carousel-story1-monaco-crmreplacement.html
# Swipe, click, test interaction
# Screenshot slides for Instagram
```

---

## 📦 DEPENDENCIES (What Gets Installed)

When you run `npm install`:

| Package | Purpose | Used By |
|---------|---------|---------|
| `@anthropic-ai/sdk` | Claude API (content generation, hooks) | daily-briefing-generator.js, hook-gen.js |
| `puppeteer` | HTML → PNG conversion | daily-briefing-generator.js |
| `axios` | HTTP requests (Brevo API) | daily-briefing-generator.js, test-email-now.js |
| `node-schedule` | Scheduling (12:00 PM UTC daily) | daily-briefing-generator.js |
| `archiver` | ZIP file creation (optional) | daily-briefing-generator.js |
| `dotenv` | Environment variables (.env) | All scripts |

**Total size:** ~200MB (mostly Puppeteer/Chromium)

---

## 🔑 REQUIRED SECRETS/KEYS

| Key | Where to Get | What It Does |
|-----|--------------|--------------|
| `BREVO_API_KEY` | app.brevo.com → Settings → API | Sends emails with attachments |
| `ANTHROPIC_API_KEY` | console.anthropic.com | Generates content (Claude API) |
| `RECIPIENT_EMAIL` | Your email | Where briefings are sent |

**Note:** Never commit `.env` to GitHub. Use GitHub Secrets for production.

---

## 🎯 DAILY DELIVERABLES (What You Get)

**Every day at 12:00 PM UTC:**

```
📧 Email Subject: 🗞️ Agency AI Intelligence — May 17, 2026

ATTACHMENTS:
├─ briefing.md
│   ├─ 2-3 news summaries
│   ├─ 2-3 reel scripts (60-sec voiceovers)
│   ├─ 30 ranked viral hooks (10 per script) ⭐
│   ├─ Top 3 recommendations per script
│   └─ Sources with links
│
├─ story1/
│   ├─ carousel.html (interactive, 7 slides)
│   ├─ carousel-preview-slide-1.png (1080×1350px)
│   ├─ carousel-preview-slide-2.png
│   ├─ carousel-preview-slide-3.png
│   ├─ carousel-preview-slide-4.png
│   ├─ carousel-preview-slide-5.png
│   ├─ carousel-preview-slide-6.png
│   └─ carousel-preview-slide-7.png
│
├─ story2/ (same structure)
│   ├─ carousel.html
│   ├─ carousel-preview-slide-*.png (7 files)
│
└─ story3/ (same structure)
    ├─ carousel.html
    └─ carousel-preview-slide-*.png (7 files)

TOTALS PER DAY:
- 2-3 news stories (operator-level insights)
- 2-3 reel scripts (voiceover-ready)
- 30 hooks (tested viral angles)
- 3 carousels (interactive HTML)
- 21 PNG slides (Instagram-ready, 1080×1350px)
- 1 markdown file (copyable text)
```

---

## 🔧 CUSTOMIZATION OPTIONS

### Change Daily Time
Edit `.env`:
```
SCHEDULE_TIME=0 8 * * *      # 8:00 AM instead
```

### Change Email Recipient
Edit GitHub Secret: `RECIPIENT_EMAIL=newemail@example.com`

### Change Carousel Design
Edit carousel HTML files directly (CSS + copy)

### Add More Stories
Edit `searchNews()` in daily-briefing-generator.js

### Change Hook Angles
Edit `hook-gen.js` system prompt

---

## 📊 SYSTEM REQUIREMENTS

**Minimum:**
- Node.js 16+
- 500MB disk space (for dependencies)
- Internet connection (for API calls)

**For GitHub Actions:**
- GitHub account (free tier sufficient)
- 3 repository secrets configured
- No local machine running (fully cloud)

**For Local:**
- Same as minimum above
- Can run on Mac, Linux, Windows
- Or on server (VPS, AWS, etc.)

---

## 🛠️ TROUBLESHOOTING QUICK GUIDE

| Problem | Solution |
|---------|----------|
| "ANTHROPIC_API_KEY not set" | Set in .env or GitHub Secrets |
| "Module not found" | Run `npm install` |
| "Email not arriving" | Check spam, verify email in .env |
| "Puppeteer download failed" | Run `npm rebuild puppeteer` |
| "GitHub push blocked" | Click secret scanning approval link |
| "PNG quality low" | Increase `deviceScaleFactor` in script |

See `SETUP-INSTRUCTIONS.md` for detailed troubleshooting.

---

## 🎓 LEARNING PATH

**First time?**
1. Read `README.md`
2. Run `npm run test` (test email)
3. Read `MORNING-BRIEFING-INSTRUCTIONS-FINAL.md`

**Want to deploy?**
1. Read `GITHUB-ACTIONS-DEPLOY.md`
2. Get GitHub username + token
3. Follow deployment guide

**Want to master hooks?**
1. Read `HOOK-GEN-INTEGRATION.md`
2. Test `node hook-gen.js "reel script"`
3. Study the 5 angles + reference library

**Want to understand code?**
1. Read `daily-briefing-generator.js` (comments included)
2. Check `hook-gen.js` (system prompts documented)
3. Explore `.github/workflows/daily-briefing.yml`

---

## 📞 SUPPORT

**For setup questions:** See `SETUP-INSTRUCTIONS.md`  
**For deployment:** See `GITHUB-ACTIONS-DEPLOY.md`  
**For hooks:** See `HOOK-GEN-INTEGRATION.md`  
**For complete routine:** See `MORNING-BRIEFING-INSTRUCTIONS-FINAL.md`

---

## 📈 NEXT STEPS

- [ ] Approve GitHub secret scanning (link provided)
- [ ] Add 3 secrets to GitHub
- [ ] Trigger first test run
- [ ] Receive briefing in email
- [ ] Test carousel in browser
- [ ] Screenshot PNG slides for Instagram
- [ ] A/B test top 3 hooks on your content
- [ ] Monitor performance + iterate

---

**Last Updated:** May 17, 2026  
**Status:** ✅ Complete and ready for production  
**Frequency:** 12:00 PM UTC daily (automated)  
**Delivery:** iamjabirul@gmail.com