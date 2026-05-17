#!/usr/bin/env node

/**
 * QUICK TEST - Send sample briefing email immediately
 * No heavy dependencies, just Brevo API
 */

require('dotenv').config();
const axios = require('axios');
const fs = require('fs');
const path = require('path');

const BREVO_API_KEY = process.env.BREVO_API_KEY;
const RECIPIENT_EMAIL = process.env.RECIPIENT_EMAIL || 'iamjabirul@gmail.com';

async function sendTestEmail() {
  console.log('📧 Sending test email to:', RECIPIENT_EMAIL);

  const htmlContent = `
  <html>
    <head>
      <style>
        body { font-family: 'Arial', sans-serif; background: #f4f8f8; }
        .container { max-width: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; }
        h1 { color: #013E42; }
        .story { margin: 30px 0; padding: 20px; border-left: 4px solid #01696F; background: #F4F8F8; }
        .story h2 { color: #01696F; margin-top: 0; }
        .cta { margin-top: 30px; padding: 20px; background: linear-gradient(165deg, #013E42 0%, #01696F 50%, #4F9EA3 100%); color: white; border-radius: 8px; }
        .attachments { margin-top: 20px; padding: 15px; background: #DDE8E8; border-radius: 8px; }
        .attachments h3 { margin-top: 0; }
        .attachments ul { margin: 0; padding-left: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🗞️ Agency AI Intelligence — ${new Date().toLocaleDateString()}</h1>
        <p>Here's what moved in AI in the last 24 hours — filtered for agency operators who run on revenue, not hype.</p>

        <div class="story">
          <h2>Story #1: Monaco Raises $50M Series B</h2>
          <p><strong>Source:</strong> TechCrunch</p>
          <p><strong>What Happened:</strong> Monaco, the AI-native CRM platform founded by ex-Brex sales leader Sam Blond, just raised $50M in Series B funding (led by Benchmark). Unlike traditional CRMs, Monaco deploys human-guided AI agents that actively monitor accounts, research prospects, and automatically update your pipeline.</p>
          <p><strong>Why You Should Care:</strong> If your pipeline is still being manually managed, your competitors using Monaco are already running 3x faster on follow-up and qualification. This is the CRM that kills response-time delays.</p>
        </div>

        <div class="story">
          <h2>Story #2: HubSpot Launches AEO Sensor Dashboard</h2>
          <p><strong>Source:</strong> HubSpot / MarketingProfs</p>
          <p><strong>What Happened:</strong> HubSpot just launched AEO Sensor, a public dashboard that tracks how ChatGPT, Gemini, Perplexity, and other AI answer engines are citing and referring to websites. For the first time, agencies can see where their clients are appearing (or NOT appearing) inside AI tools.</p>
          <p><strong>Why You Should Care:</strong> Your clients' leads are now flowing through ChatGPT and Gemini, not just Google. If your client isn't getting cited by AI, they're invisible to users asking questions. This changes your entire visibility strategy.</p>
        </div>

        <div class="story">
          <h2>Story #3: Microsoft Agent 365 Goes GA at $15/User</h2>
          <p><strong>Source:</strong> Microsoft Security Blog</p>
          <p><strong>What Happened:</strong> Microsoft launched Agent 365 on May 1, 2026, at $15 per user per month. This is a full enterprise platform for deploying, managing, and securing autonomous AI agents at scale. Agents can execute multi-step workflows: client reporting, proposal generation, task management, with full IT governance and security controls.</p>
          <p><strong>Why You Should Care:</strong> If your team is doing 10+ hours per week of manual tasks, you can now deploy agents to automate that work at $15/user—cheaper than hiring an admin, faster than any tool. Immediate ROI play.</p>
        </div>

        <div class="cta">
          <h2>Your Next Move</h2>
          <p>This is a test email. Your full daily briefing will include:</p>
          <ul>
            <li>✅ Complete news summaries with sources</li>
            <li>✅ 60-second reel scripts (ready to shoot)</li>
            <li>✅ Interactive HTML carousels (7 slides each)</li>
            <li>✅ PNG exports (1080×1350px, Instagram-ready)</li>
            <li>✅ Organized in folders by story</li>
          </ul>
          <p style="margin-bottom: 0;">Everything arrives here automatically at 12:00 PM every day.</p>
        </div>

        <div class="attachments">
          <h3>📎 Today's Files</h3>
          <p>In your full daily delivery, you'll receive:</p>
          <ul>
            <li>briefing.md — Full text (copy/paste for voiceovers)</li>
            <li>story1/carousel.html — Interactive carousel (open in browser)</li>
            <li>story1/carousel-preview.png — Instagram-ready image</li>
            <li>story2/carousel.html + .png</li>
            <li>story3/carousel.html + .png</li>
          </ul>
        </div>

        <p style="margin-top: 40px; color: #888; font-size: 12px;">
          Generated: ${new Date().toLocaleString()}<br>
          Agency AI Intelligence — Automated Daily Briefing<br>
          <a href="mailto:hello@agencyaiintelligence.com" style="color: #01696F;">hello@agencyaiintelligence.com</a>
        </p>
      </div>
    </body>
  </html>
  `;

  try {
    const response = await axios.post('https://api.brevo.com/v3/smtp/email', {
      to: [
        {
          email: RECIPIENT_EMAIL,
          name: 'Agency AI Intelligence Test'
        }
      ],
      sender: {
        email: 'noreply@agencyaiintelligence.com',
        name: 'Agency AI Intelligence'
      },
      subject: `✅ TEST: Agency AI Intelligence — ${new Date().toLocaleDateString()}`,
      htmlContent: htmlContent,
      replyTo: {
        email: 'hello@agencyaiintelligence.com',
        name: 'Agency AI Intelligence'
      }
    }, {
      headers: {
        'api-key': BREVO_API_KEY,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ TEST EMAIL SENT SUCCESSFULLY!\n');
    console.log(`📧 Recipient: ${RECIPIENT_EMAIL}`);
    console.log(`⏰ Time: ${new Date().toLocaleString()}`);
    console.log(`📬 Check your inbox (may take 10-30 seconds)\n`);
    console.log('Response ID:', response.data?.messageId || 'Sent');
    console.log('\n🎯 Next: Setup runs daily at 12:00 PM automatically');

    return response.data;
  } catch (error) {
    console.error('❌ Email failed:', error.response?.data || error.message);
    if (error.response?.status === 401) {
      console.error('\n⚠️  Invalid API key. Check your BREVO_API_KEY in .env');
    }
    process.exit(1);
  }
}

console.log('\n' + '='.repeat(60));
console.log('🧪 AGENCY AI INTELLIGENCE - TEST EMAIL');
console.log('='.repeat(60) + '\n');

sendTestEmail().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
