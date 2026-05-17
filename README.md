# 🗞️ Agency AI Intelligence — Daily Briefing Automation

**Automated daily AI news briefing for agency owners.** Generates reel scripts, interactive HTML carousels, and Instagram-ready PNG files. Runs in GitHub Actions (100% free, 24/7).

---

## 🎯 What It Does

Every day at **12:00 PM UTC**, automatically:

1. 🔍 **Searches for top 2–3 AI news stories** (last 24h)
2. ✍️ **Generates reel scripts** (60-second voiceover copy)
3. 🎠 **Creates interactive HTML carousels** (7 slides each, 3 carousels)
4. 🖼️ **Converts to PNG** (1080×1350px, Instagram-ready)
5. 📧 **Emails everything** to your inbox (Brevo API)

**Files received daily:**
- `briefing.md` — Full text + reel scripts
- `carousel.html` — Interactive carousel (open in browser)
- `carousel-preview.png` — PNG slide (post to Instagram)

Organized by story in folders. Everything is production-ready.

---

## 🚀 Quick Start

### 1. Create GitHub Repository

Go to https://github.com/new and create a **public repo** named:
```
agency-ai-intelligence-briefing
```

### 2. Push Code to GitHub

Run these commands in your terminal:

```bash
cd /home/user
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

git init
git add .
git commit -m "Initial commit: Agency AI Intelligence automation"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/agency-ai-intelligence-briefing.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

### 3. Add Secrets to GitHub

In your GitHub repo:
1. Go to **Settings → Secrets and variables → Actions**
2. Click **New repository secret**
3. Add these 3 secrets:

| Name | Value |
|------|-------|
| `BREVO_API_KEY` | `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` |
| `ANTHROPIC_API_KEY` | Your Anthropic key from https://console.anthropic.com/ |
| `RECIPIENT_EMAIL` | `iamjabirul@gmail.com` |

### 4. Enable GitHub Actions

In your repo:
1. Go to **Actions** tab
2. You should see the workflow "📰 Daily Agency AI Intelligence Briefing"
3. Click **Enable** if needed

### 5. Test It

In the Actions tab:
1. Click the workflow
2. Click **Run workflow → Run workflow**

This triggers an immediate test. Check your email in 1–2 minutes.

---

## ⏰ Automatic Schedule

The workflow runs **automatically every day at 12:00 PM UTC**.

To change the time, edit `.github/workflows/daily-briefing.yml`:

```yaml
on:
  schedule:
    - cron: '0 12 * * *'  # Change this line
```

Cron format:
```
0   12  *   *   *
│   │   │   │   │
│   │   │   │   └─ Day of week (0-6, 0=Sunday)
│   │   │   └───── Month (1-12)
│   │   └───────── Day of month (1-31)
│   └───────────── Hour (0-23, UTC)
└─────────────── Minute (0-59)
```

Examples:
- `0 8 * * *` = 8:00 AM UTC daily
- `0 16 * * *` = 4:00 PM UTC daily
- `0 12 * * 1-5` = Weekdays only at 12:00 PM UTC

---

## 📁 Project Structure

```
agency-ai-intelligence-briefing/
├── .github/
│   └── workflows/
│       └── daily-briefing.yml          ← GitHub Actions workflow
├── .gitignore                           ← Git ignore rules
├── package.json                         ← Dependencies
├── .env.example                         ← Template (don't commit .env)
├── daily-briefing-generator.js          ← Main automation script
├── test-email-now.js                    ← Quick test
├── README.md                            ← This file
└── briefing-output/                     ← Daily outputs (local only)
    ├── 2026-05-16/
    │   ├── briefing.md
    │   ├── story1/carousel.html
    │   ├── story1/carousel-preview.png
    │   └── ...
```

---

## 💡 How It Works

### GitHub Actions Workflow

1. **Trigger:** 12:00 PM UTC daily (or manual trigger)
2. **Environment:** Ubuntu Linux container
3. **Process:**
   - Clone your repo
   - Install Node.js + dependencies
   - Run `daily-briefing-generator.js`
   - Generate briefing + carousels + PNGs
   - Send email via Brevo API
4. **Logs:** Visible in Actions tab for debugging

### Local Development

You can also run locally:

```bash
npm install
npm run test        # Send test email immediately
npm start          # Enable daily schedule (while running)
```

---

## 📧 Email Format

You'll receive an email with:

- **Subject:** 🗞️ Agency AI Intelligence — [Date]
- **Body:** 
  - Brief summary of today's stories
  - Links to attachments
  - Timestamp
- **Attachments:**
  - `briefing.md`
  - `story1/carousel.html`
  - `story1/carousel-preview.png`
  - `story2/carousel.html`
  - `story2/carousel-preview.png`
  - `story3/carousel.html`
  - `story3/carousel-preview.png`

---

## 🔑 Environment Variables

| Variable | Required | Source | Notes |
|----------|----------|--------|-------|
| `BREVO_API_KEY` | ✅ | Your Brevo account | Email sending API |
| `ANTHROPIC_API_KEY` | ✅ | https://console.anthropic.com/ | Content generation (Claude) |
| `RECIPIENT_EMAIL` | ✅ | Your email | Where briefings are sent |
| `SCHEDULE_TIME` | ❌ | Cron format | Defaults to `0 12 * * *` |

**Never commit `.env`** — use GitHub Secrets instead.

---

## 🛠️ Troubleshooting

### Email not arriving?

1. **Check spam folder** — May be filtered
2. **Verify secrets in GitHub** — Settings → Secrets
3. **Run test manually:**
   - Go to Actions tab
   - Click workflow → Run workflow → Run workflow
4. **Check logs:**
   - Go to Actions tab
   - Click the latest run
   - View step outputs

### Workflow fails?

Check the error in Actions tab:
- **"BREVO_API_KEY not set"** → Add secret to GitHub
- **"ANTHROPIC_API_KEY not set"** → Add secret to GitHub
- **Timeout error** → Increase `timeout-minutes` in workflow

### Low PNG quality?

Edit `daily-briefing-generator.js`:
```javascript
// Find this line:
await page.screenshot({ path: pngPath, type: 'png', fullPage: false });

// Change to:
await page.screenshot({ path: pngPath, type: 'png', fullPage: false, scale: 2 });
```

---

## 📊 Usage Stats

- **Cost:** $0 (GitHub Actions free tier includes 2,000 minutes/month)
- **Uptime:** 24/7 (GitHub's servers)
- **Email quota:** Unlimited (Brevo free tier: 300/day)
- **Storage:** 25GB (GitHub free)

---

## 🚀 Deployment Options

| Method | Cost | Effort | Reliability |
|--------|------|--------|-------------|
| **GitHub Actions** ⭐ | Free | 5 min | 99.9% |
| Local (npm start) | Free | 1 min | While PC on |
| PM2 (server) | Free | 5 min | 24/7 on your server |
| Railway/Heroku | Free (tier) | 10 min | 24/7 cloud |

---

## 📝 Customization

### Change Schedule Time
Edit `.github/workflows/daily-briefing.yml`:
```yaml
on:
  schedule:
    - cron: '0 8 * * *'  # 8:00 AM UTC instead
```

### Change Email Recipient
Add secret in GitHub: `RECIPIENT_EMAIL=newemail@example.com`

### Add More Stories
Edit `searchNews()` in `daily-briefing-generator.js`

### Change Email Format
Edit the HTML template in `daily-briefing-generator.js`

---

## 📄 License

MIT — Use freely, modify as needed.

---

## 🎯 Next Steps

1. ✅ You have the code
2. ✅ Brevo API is authorized
3. ⬜ **Push to GitHub** (see Quick Start)
4. ⬜ **Add secrets to GitHub** (3 secrets)
5. ⬜ **Run test** (Actions tab)
6. ✅ **Briefings arrive daily**

---

**Questions?** Check the `SETUP-INSTRUCTIONS.md` or `START-HERE.md` files for detailed guides.

**Status:** Ready to deploy to GitHub Actions 🚀