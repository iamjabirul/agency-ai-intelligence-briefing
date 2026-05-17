# 🚀 SETUP: Agency AI Intelligence Daily Automation

## WHAT THIS DOES

Runs **every day at 12:00 PM** and:
1. ✅ Searches for top 2-3 AI news stories (last 24h)
2. ✅ Generates reel scripts + markdown briefing
3. ✅ Creates interactive HTML carousels
4. ✅ Converts carousels to PNG (1080×1350px, lossless)
5. ✅ Organizes in folders (story1/, story2/, story3/)
6. ✅ **Emails everything to iamjabirul@gmail.com via Brevo**

---

## QUICK START (5 minutes)

### Step 1: Install Node.js
Make sure you have Node.js 16+ installed:
```bash
node --version
npm --version
```

If not installed, download from: https://nodejs.org/

### Step 2: Install Dependencies
```bash
cd /home/user
npm install
```

This installs:
- `@anthropic-ai/sdk` — Claude API for content generation
- `puppeteer` — HTML to PNG conversion
- `axios` — Brevo API calls
- `node-schedule` — Daily scheduling
- `archiver` — File compression (if needed)
- `dotenv` — Environment variables

### Step 3: Set Up Environment Variables
Copy the example file and add your keys:

```bash
cp .env.example .env
```

Edit `.env` and fill in:
```
BREVO_API_KEY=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
ANTHROPIC_API_KEY=sk-ant-your-key-here
RECIPIENT_EMAIL=iamjabirul@gmail.com
SCHEDULE_TIME=0 12 * * *
```

**Where to get keys:**
- **Brevo API Key:** Already provided ✅
- **Anthropic API Key:** Get from https://console.anthropic.com/
- **Recipient Email:** Already set to iamjabirul@gmail.com ✅

### Step 4: Test It
Run the briefing once to test (don't wait for 12:00):

```bash
npm run test
```

This will:
- Generate a sample briefing
- Create HTML carousels
- Convert to PNG
- Send test email to iamjabirul@gmail.com

Check your email! (may take 30 seconds)

---

## DEPLOY (Choose One)

### Option A: Local Machine (Simplest)
Run on your computer as a background process:

```bash
npm start
```

This starts the scheduler and keeps it running. Close with `Ctrl+C`.

**To keep running after restart:**
- **Mac/Linux:** Use `pm2` or `systemd`
- **Windows:** Use Task Scheduler or `pm2`

### Option B: Cloud Server (AWS, DigitalOcean, Heroku)
1. Push code to GitHub
2. Deploy to your preferred platform
3. Set environment variables in platform settings
4. The script runs automatically at 12:00 daily

### Option C: GitHub Actions (Free, No Server Needed)
Create `.github/workflows/daily-briefing.yml`:

```yaml
name: Daily Briefing

on:
  schedule:
    - cron: '0 12 * * *'

jobs:
  briefing:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run test
        env:
          BREVO_API_KEY: ${{ secrets.BREVO_API_KEY }}
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
          RECIPIENT_EMAIL: iamjabirul@gmail.com
```

---

## FILE STRUCTURE

After first run, you'll have:

```
briefing-output/
├── 2026-05-16/
│   ├── briefing.md
│   ├── story1/
│   │   ├── carousel.html (interactive)
│   │   └── carousel-preview.png (1080×1350px)
│   ├── story2/
│   │   ├── carousel.html
│   │   └── carousel-preview.png
│   └── story3/
│       ├── carousel.html
│       └── carousel-preview.png
├── 2026-05-17/
│   └── [same structure]
```

All files are **attached to the daily email**.

---

## WHAT YOU GET IN THE EMAIL

**Subject:** 🗞️ Agency AI Intelligence — May 16, 2026

**Attachments:**
- `briefing.md` — Full text with headlines, summaries, reel scripts
- `story1/carousel.html` — Clickable, interactive carousel
- `story1/carousel-preview.png` — Screenshot-ready PNG
- `story2/carousel.html`
- `story2/carousel-preview.png`
- `story3/carousel.html`
- `story3/carousel-preview.png`

**How to use:**
1. Open `.html` files in browser to see interactive carousels
2. Screenshot each PNG slide for Instagram
3. Copy reel scripts from `.md` file for video voiceovers
4. Post PNGs directly to Instagram as carousel

---

## CUSTOMIZATION

### Change Email Time
Edit `.env`:
```
SCHEDULE_TIME=0 8 * * *      # 8:00 AM daily
SCHEDULE_TIME=0 18 * * *     # 6:00 PM daily
SCHEDULE_TIME=0 12 * * 1-5   # Weekdays only at 12:00
```

Cron format reference:
```
0   12  *   *   *
│   │   │   │   │
│   │   │   │   └─ Day of week (0-6, 0=Sunday)
│   │   │   └───── Month (1-12)
│   │   └───────── Day of month (1-31)
│   └───────────── Hour (0-23)
└─────────────── Minute (0-59)
```

### Change Recipient Email
Edit `.env`:
```
RECIPIENT_EMAIL=your-email@company.com
```

### Change PNG Dimensions
Edit `daily-briefing-generator.js`:
```javascript
PNG_WIDTH: 1080,      // Instagram carousel standard
PNG_HEIGHT: 1350,     // Instagram carousel standard
```

### Add More Stories
Edit the `searchNews()` function to return more story objects.

---

## TROUBLESHOOTING

**"BREVO_API_KEY not set"**
- Make sure `.env` file exists
- Check the key is pasted correctly
- Restart the script after updating `.env`

**"Puppeteer failed to download browser"**
- Run: `npm rebuild puppeteer`
- Or: `export PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true` (use system Chrome)

**Email not arriving**
- Check spam folder
- Verify email address in `.env`
- Run `npm run test` to send a test email
- Check Brevo dashboard for error logs

**PNG quality is low**
- The script uses `deviceScaleFactor: 2` for 2x resolution
- If still low, increase to `deviceScaleFactor: 3` or `4`

**Script stops running**
- Use `pm2` to keep it running:
  ```bash
  npm install -g pm2
  pm2 start daily-briefing-generator.js
  pm2 save
  pm2 startup
  ```

---

## SUPPORT

**Questions?** Check:
- `.env` file is set up correctly
- Node.js version is 16+
- All npm dependencies installed (`npm install`)
- Run `npm run test` to diagnose

---

**Status:** Ready to deploy 🚀

**Next Steps:**
1. Run `npm install`
2. Copy and fill `.env.example` → `.env`
3. Run `npm run test`
4. Check email for test briefing
5. Run `npm start` to enable daily scheduling