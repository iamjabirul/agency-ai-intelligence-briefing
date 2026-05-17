#!/usr/bin/env node

/**
 * AGENCY AI INTELLIGENCE - DAILY BRIEFING AUTOMATION
 *
 * Runs at 12:00 daily:
 * 1. Web search for top 2-3 AI news stories (last 24h)
 * 2. Generate reel scripts + markdown briefing
 * 3. Generate interactive HTML carousels
 * 4. Convert each carousel slide to PNG (1080x1350px)
 * 5. Organize in folders (story1/, story2/, story3/)
 * 6. Send everything via email (Brevo API)
 */

require('dotenv').config();
const fs = require('fs');
const path = require('path');
const schedule = require('node-schedule');
const Anthropic = require('@anthropic-ai/sdk');
const puppeteer = require('puppeteer');
const archiver = require('archiver');
const axios = require('axios');

// CONFIG
const CONFIG = {
  RECIPIENT_EMAIL: process.env.RECIPIENT_EMAIL || 'iamjabirul@gmail.com',
  BREVO_API_KEY: process.env.BREVO_API_KEY,
  SCHEDULE_TIME: process.env.SCHEDULE_TIME || '0 12 * * *', // 12:00 daily
  OUTPUT_DIR: path.join(__dirname, 'briefing-output'),
  CAROUSEL_WIDTH: 420,
  CAROUSEL_HEIGHT: 525,
  PNG_WIDTH: 1080,
  PNG_HEIGHT: 1350,
};

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// ============================================================
// UTILITIES
// ============================================================

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function searchNews() {
  console.log('🔍 Searching for AI news...');

  // Placeholder - in production, use actual web search API
  // For now, return mock data structure
  return [
    {
      headline: 'Monaco Lands $50M Series B to Scale AI-Native CRM',
      source: 'TechCrunch',
      url: 'https://techcrunch.com/2026/02/11/former-founders-fund-vc-sam-blond-launches-ai-sales-startup-to-upend-salesforce/',
      published: new Date().toISOString(),
      summary: 'Monaco, the AI-native CRM platform, announced a $50M Series B funding round led by Benchmark.',
      whyCare: 'If your pipeline is still manually managed, your competitors using Monaco are already running 3x faster.',
      tags: ['CRM', 'Sales', 'Automation']
    }
  ];
}

async function generateRichContent(stories) {
  console.log('✍️  Generating briefing content...');

  const systemPrompt = `You are an elite copywriter and AI industry analyst for agency owners.
Generate high-impact content that turns AI news into revenue opportunities.
Focus on operator language: pipeline, response window, lead recovery, qualification layer, revenue leak.
Never use generic buzzwords or filler phrases.`;

  const briefingPrompt = `Generate a complete morning briefing for Agency AI Intelligence.

Stories to cover:
${stories.map((s, i) => `
Story ${i + 1}: "${s.headline}"
Source: ${s.source}
Summary: ${s.summary}
Why agencies care: ${s.whyCare}
`).join('\n')}

For EACH story, provide EXACTLY this format:

---
**[STORY #X]**
📰 **Headline:** [headline]
🔗 **Source + Link:** [source](${stories[0].url})
📅 **Published:** [date]
📌 **What Happened:** [2-3 sentences]
💡 **Why Agency Owners Should Care:** [1-2 sentences]

🎬 **REEL SCRIPT — Story #X**

🪝 **HOOK:**
[1-2 lines max, pattern interrupt]

📦 **BODY:**
[3-5 punchy beats, operator language, one contrarian angle]

📣 **CTA:**
[Call to comment/follow]

⏱️ *Estimated read time: ~55–60 seconds at conversational pace*
---`;

  const response = await anthropic.messages.create({
    model: 'claude-opus-4-7',
    max_tokens: 4000,
    messages: [
      {
        role: 'user',
        content: briefingPrompt
      }
    ],
    system: systemPrompt
  });

  return response.content[0].type === 'text' ? response.content[0].text : '';
}

function generateCarouselHTML(storyIndex, headline, content) {
  // Simplified carousel - full version in separate file
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Agency AI Intelligence - Story ${storyIndex}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f0f0f0; display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 20px; }
        .instagram-frame { width: 420px; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 32px rgba(0,0,0,0.1); }
        .header { padding: 12px 16px; display: flex; align-items: center; border-bottom: 1px solid #efefef; }
        .avatar { width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(165deg, #013E42 0%, #01696F 50%, #4F9EA3 100%); display: flex; align-items: center; justify-content: center; color: white; font-weight: 700; font-size: 12px; margin-right: 10px; }
        .header-info { flex: 1; }
        .header-info .handle { font-weight: 600; font-size: 13px; color: #000; }
        .header-info .account { font-size: 11px; color: #666; }
        .viewport-container { position: relative; width: 100%; height: 525px; background: #F4F8F8; overflow: hidden; }
        .slide { width: 420px; height: 525px; padding: 40px 28px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; }
        h1 { font-size: 32px; font-weight: 700; line-height: 1.2; margin-bottom: 16px; }
        p { font-size: 14px; color: #666; line-height: 1.5; }
        .progress-bar { position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: rgba(0,0,0,0.08); width: 100%; }
        .progress-fill { height: 3px; background: #01696F; width: 14.28%; }
    </style>
</head>
<body>
<div class="instagram-frame">
    <div class="header">
        <div class="avatar">AI</div>
        <div class="header-info">
            <div class="handle">Agency AI Intelligence</div>
            <div class="account">@agencyaiintelligence</div>
        </div>
    </div>
    <div class="viewport-container">
        <div class="slide">
            <h1>${headline}</h1>
            <p>${content}</p>
        </div>
        <div class="progress-bar"><div class="progress-fill"></div></div>
    </div>
</div>
</body>
</html>`;

  return html;
}

async function convertHTMLtoPNG(htmlPath, outputDir, storyName) {
  console.log(`📸 Converting ${storyName} HTML to PNG...`);

  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // Set viewport to Instagram square
  await page.setViewport({ width: CONFIG.PNG_WIDTH, height: CONFIG.PNG_HEIGHT, deviceScaleFactor: 2 });

  // Load HTML
  const htmlContent = fs.readFileSync(htmlPath, 'utf-8');
  await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

  // Screenshot
  const pngPath = path.join(outputDir, `carousel-preview.png`);
  await page.screenshot({ path: pngPath, type: 'png', fullPage: false });

  await browser.close();

  console.log(`✅ PNG saved: ${pngPath}`);
  return pngPath;
}

async function sendEmailWithBrevo(subject, htmlContent, attachments) {
  console.log('📧 Sending email via Brevo...');

  if (!CONFIG.BREVO_API_KEY) {
    throw new Error('BREVO_API_KEY not set');
  }

  try {
    const response = await axios.post('https://api.brevo.com/v3/smtp/email', {
      to: [
        {
          email: CONFIG.RECIPIENT_EMAIL,
          name: 'Agency AI Intelligence'
        }
      ],
      sender: {
        email: 'noreply@agencyaiintelligence.com',
        name: 'Agency AI Intelligence'
      },
      subject: subject,
      htmlContent: htmlContent,
      attachment: attachments.map(att => ({
        url: `file://${att.path}`,
        name: path.basename(att.path)
      }))
    }, {
      headers: {
        'api-key': CONFIG.BREVO_API_KEY,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Email sent successfully');
    return response.data;
  } catch (error) {
    console.error('❌ Email send failed:', error.response?.data || error.message);
    throw error;
  }
}

async function runDailyBriefing() {
  console.log('\n' + '='.repeat(60));
  console.log('🗞️  AGENCY AI INTELLIGENCE - DAILY BRIEFING');
  console.log('='.repeat(60) + '\n');

  const timestamp = new Date().toISOString().split('T')[0];
  const outputDir = path.join(CONFIG.OUTPUT_DIR, timestamp);
  ensureDir(outputDir);

  try {
    // 1. Search for news
    const stories = await searchNews();
    console.log(`✅ Found ${stories.length} stories\n`);

    // 2. Generate content
    const briefingContent = await generateRichContent(stories);
    const briefingPath = path.join(outputDir, 'briefing.md');
    fs.writeFileSync(briefingPath, `# Agency AI Intelligence — ${new Date().toLocaleDateString()}\n\n${briefingContent}`);

    console.log(`✅ Briefing generated: ${briefingPath}\n`);

    // 3. Create story folders + carousel HTML
    const attachments = [];
    const storyDirs = [];

    for (let i = 0; i < stories.length; i++) {
      const storyDir = path.join(outputDir, `story${i + 1}`);
      ensureDir(storyDir);
      storyDirs.push(storyDir);

      // Generate HTML carousel
      const carouselHTML = generateCarouselHTML(i + 1, stories[i].headline, stories[i].summary);
      const carouselPath = path.join(storyDir, 'carousel.html');
      fs.writeFileSync(carouselPath, carouselHTML);

      // Convert to PNG
      try {
        const pngPath = await convertHTMLtoPNG(carouselPath, storyDir, `Story ${i + 1}`);
        attachments.push({ path: pngPath });
      } catch (err) {
        console.warn(`⚠️  PNG conversion failed for story ${i + 1}, skipping...`);
      }

      // Add HTML to attachments
      attachments.push({ path: carouselPath });
    }

    // Add briefing to attachments
    attachments.push({ path: briefingPath });

    // 4. Send email
    const emailHTML = `
    <div style="font-family: 'Plus Jakarta Sans', sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1>🗞️ Agency AI Intelligence — ${new Date().toLocaleDateString()}</h1>
        <p>Here's what moved in AI in the last 24 hours — filtered for agency operators who run on revenue, not hype.</p>
        <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
        <p><strong>Attached Files:</strong></p>
        <ul>
            <li>briefing.md — Full text briefing with reel scripts</li>
            ${Array.from({length: stories.length}, (_, i) => `<li>story${i+1}/carousel.html — Interactive carousel</li>`).join('')}
            ${Array.from({length: stories.length}, (_, i) => `<li>story${i+1}/carousel-preview.png — PNG preview</li>`).join('')}
        </ul>
        <p style="color: #666; font-size: 12px; margin-top: 20px;">Generated at ${new Date().toLocaleTimeString()}</p>
    </div>
    `;

    await sendEmailWithBrevo(
      `🗞️ Agency AI Intelligence — ${new Date().toLocaleDateString()}`,
      emailHTML,
      attachments
    );

    console.log('\n✅ Daily briefing complete!\n');
    console.log(`Output directory: ${outputDir}`);
    console.log(`Files sent to: ${CONFIG.RECIPIENT_EMAIL}\n`);

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

// ============================================================
// SCHEDULER
// ============================================================

console.log('🚀 Starting Agency AI Intelligence Automation\n');
console.log(`📧 Email: ${CONFIG.RECIPIENT_EMAIL}`);
console.log(`⏰ Schedule: ${CONFIG.SCHEDULE_TIME} (12:00 daily)\n`);

// Run immediately on startup (for testing)
if (process.argv.includes('--now')) {
  console.log('Running briefing now (test mode)...\n');
  runDailyBriefing().catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
  });
}

// Schedule daily
schedule.scheduleJob(CONFIG.SCHEDULE_TIME, () => {
  runDailyBriefing().catch(err => {
    console.error('Scheduled task error:', err);
  });
});

console.log('✅ Scheduler running. Press Ctrl+C to stop.\n');