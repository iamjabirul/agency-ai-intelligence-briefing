# 🚀 GITHUB ACTIONS AUTOMATED DEPLOYMENT

**Complete automation:** Code → GitHub → Actions → Daily emails (100% free)

---

## ⚡ FASTEST WAY (Automated)

Run this ONE command:

```bash
bash /home/user/deploy-to-github.sh
```

This does everything:
1. ✅ Initializes git
2. ✅ Commits all files
3. ✅ Pushes to GitHub
4. ✅ Shows you next steps

That's it! The script handles all the git commands.

---

## 📋 WHAT THE SCRIPT DOES

When you run `deploy-to-github.sh`:

1. **Asks for your GitHub username** (e.g., `jabirul`)
2. **Creates a repo named** `agency-ai-intelligence-briefing`
3. **Initializes git locally**
4. **Commits all files**
5. **Pushes to GitHub**
6. **Shows you instructions for adding secrets**

---

## 🎯 MANUAL DEPLOYMENT (If You Prefer)

If you don't want to use the script, here are the commands:

```bash
cd /home/user

# Configure git
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Initialize repo
git init
git branch -M main

# Stage and commit
git add .
git commit -m "Agency AI Intelligence automation - GitHub Actions"

# Add remote
git remote add origin https://github.com/YOUR-USERNAME/agency-ai-intelligence-briefing.git

# Push
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

---

## ⚙️ AFTER DEPLOYMENT

### Step 1: Add Secrets (5 minutes)

1. Go to your repo on GitHub:
   ```
   https://github.com/YOUR-USERNAME/agency-ai-intelligence-briefing
   ```

2. Click: **Settings** → **Secrets and variables** → **Actions**

3. Click: **New repository secret**

4. Add these 3 secrets:

   **Secret 1:**
   - Name: `BREVO_API_KEY`
   - Value: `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`

   **Secret 2:**
   - Name: `ANTHROPIC_API_KEY`
   - Value: Get from https://console.anthropic.com/ (your API key)

   **Secret 3:**
   - Name: `RECIPIENT_EMAIL`
   - Value: `iamjabirul@gmail.com`

### Step 2: Test Immediately

1. Go to: **Actions** tab
2. Click: **📰 Daily Agency AI Intelligence Briefing**
3. Click: **Run workflow** → **Run workflow**

Your test email arrives in 1-2 minutes.

### Step 3: Auto-Schedule (Already Set)

Once secrets are added, the workflow automatically runs at **12:00 PM UTC daily**.

No more setup needed! ✨

---

## 📊 WHAT HAPPENS AUTOMATICALLY

```
12:00 PM UTC (every day)
    ↓
GitHub Actions starts
    ↓
Installs Node.js + dependencies
    ↓
Runs daily-briefing-generator.js
    ↓
Searches for AI news
    ↓
Generates reel scripts
    ↓
Creates HTML carousels
    ↓
Converts to PNG (1080×1350px)
    ↓
Sends email via Brevo
    ↓
Done ✅
    ↓
Email in your inbox
```

**Time:** ~2 minutes per day
**Cost:** $0 (free GitHub Actions)
**Uptime:** 99.9% (GitHub's servers)

---

## 🔧 CUSTOMIZE SCHEDULE

If you want a different time than 12:00 PM UTC:

1. Go to your repo on GitHub
2. Open: `.github/workflows/daily-briefing.yml`
3. Click the pencil icon to edit
4. Find this line:
   ```yaml
   - cron: '0 12 * * *'
   ```
5. Change to your preferred time (cron format)
6. Click: **Commit changes**

Examples:
- `0 8 * * *` = 8:00 AM UTC
- `0 16 * * *` = 4:00 PM UTC
- `0 12 * * 1-5` = Weekdays only

---

## 📧 WHAT YOU GET DAILY

**Email arrives at 12:00 PM UTC with:**

```
subject: 🗞️ Agency AI Intelligence — May 16, 2026

Attachments:
├─ briefing.md
│  └─ Full text + reel scripts (copy/paste for voiceovers)
├─ story1/carousel.html
│  └─ Interactive carousel (swipeable, 7 slides)
├─ story1/carousel-preview.png
│  └─ 1080×1350px (post directly to Instagram)
├─ story2/carousel.html
├─ story2/carousel-preview.png
├─ story3/carousel.html
└─ story3/carousel-preview.png
```

**How to use:**
- Open `.html` files in browser to preview
- Screenshot `.png` files for Instagram
- Copy reel scripts from `.md` for voiceovers

---

## 🐛 TROUBLESHOOTING

### "Workflow not running"
- ✅ Check secrets are added (Settings → Secrets)
- ✅ Go to Actions tab and manually run once
- ✅ After first manual run, auto-schedule kicks in

### "Email not arriving"
- ✅ Check spam folder
- ✅ Verify `RECIPIENT_EMAIL` secret is correct
- ✅ Go to Actions → Latest run → Check logs

### "Permission denied when pushing"
- ✅ Make sure repo exists on GitHub first:
  - Go to https://github.com/new
  - Create repo: `agency-ai-intelligence-briefing`
  - Run deploy script again

### "Repository not found"
- ✅ Repo must be created on GitHub first
- ✅ Go to https://github.com/new
- ✅ Name: `agency-ai-intelligence-briefing` (exact name)
- ✅ Make it **Public** (required for free Actions)
- ✅ Create repo, then run deploy script

---

## 📈 WORKFLOW STATUS

Check your workflow anytime:

1. Go to your repo
2. Click: **Actions** tab
3. Click: **📰 Daily Agency AI Intelligence Briefing**

You'll see:
- ✅ Last run (passed/failed)
- ⏱️ Scheduled runs
- 📊 Run history
- 🔧 Logs (if failed)

---

## 🎯 COMPLETE CHECKLIST

- [ ] Run: `bash /home/user/deploy-to-github.sh`
- [ ] Enter your GitHub username
- [ ] Verify push to GitHub successful
- [ ] Go to repo Settings → Secrets
- [ ] Add `BREVO_API_KEY` secret
- [ ] Add `ANTHROPIC_API_KEY` secret
- [ ] Add `RECIPIENT_EMAIL` secret
- [ ] Go to Actions tab
- [ ] Click workflow → Run workflow
- [ ] Check email in 1-2 minutes
- [ ] Confirm first briefing arrived
- [ ] Done! 🎉

---

## ✨ THAT'S IT

Once secrets are added, everything runs automatically.

Your daily briefing arrives at **12:00 PM UTC** every day.

No maintenance, no baby-sitting, no costs.

🚀 **Ready?** Run this:

```bash
bash /home/user/deploy-to-github.sh
```

---

**Questions?** Check:
- `README.md` — Full project overview
- `SETUP-INSTRUCTIONS.md` — Detailed setup guide
- `.github/workflows/daily-briefing.yml` — Workflow source code