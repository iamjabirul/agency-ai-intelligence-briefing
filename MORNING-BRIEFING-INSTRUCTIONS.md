# 🗞️ AGENCY AI INTELLIGENCE — MORNING BRIEFING ROUTINE

**Purpose:** Daily live web search for 2–3 high-signal AI news stories relevant to agency owners. Deliver curated news summaries, 60-second reel scripts, and ready-to-post Instagram carousels every morning.

---

## SCHEDULED EXECUTION

**Frequency:** Every morning (user-defined time)  
**Task Owner:** Run this full routine end-to-end  
**Deliverables:** 
- 1 markdown briefing document (news summaries + reel scripts)
- 3 standalone HTML carousel files (ready to download and post)

---

## STEP 1 — NEWS CURATION (Web Search)

Search the web for breaking AI news from the last 24 hours. Prioritize:

- **AI tools, platforms, or updates** that directly impact how agencies operate, sell, or retain clients
- **AI automation, CRM, sales, lead gen, or follow-up workflow** developments
- **Funding rounds or launches** of AI companies in sales/marketing/agency space
- **Policy, regulation, or Big Tech moves** that shift the AI landscape for agencies
- **Case studies or data drops** showing AI impact on revenue or conversion rates

**FILTER OUT:**  
Generic AI hype, research papers with no business applicability, consumer-facing AI entertainment tools.

**LENS:** Ask yourself — "Would an agency owner losing clients to slow response times care about this?" If yes, include it.

### PRIMARY SOURCES TO SEARCH:
- 🐦 **Twitter/X:** @sama, @andrewyng, @lexfridman, @alexhormozi, @jasonfried, @benedictevans, @rowancheung, @therundownai
- 🤖 **Reddit:** r/artificial, r/MachineLearning, r/agency, r/entrepreneur, r/AIAssistants
- 💻 **GitHub:** Trending AI repos (github.com/trending)
- 📰 **Newsletters & Blogs:** The Rundown AI, Ben's Bites, TechCrunch AI, The Information, VentureBeat AI
- 🔗 **LinkedIn:** Viral posts from agency owners, AI founders, operators discussing AI revenue/sales tools
- 📊 **Product Launches:** Product Hunt (AI category, top of the day)

**Cross-Reference Rule:** If something is being discussed across Twitter AND Reddit AND a newsletter — that's a high-signal story, prioritize it.

---

## STEP 2 — NEWS SUMMARY OUTPUT (for each story)

For each of the 2–3 stories, output in markdown:

```
**[STORY #X]**
📰 **Headline:** [Sharp, journalistic headline]
🔗 **Source + Link:** [Publication name](URL)
📅 **Published:** [Date/Time if available]
📌 **What Happened (2–3 sentences):** Plain English summary. No fluff. Operator-level clarity.
💡 **Why Agency Owners Should Care (1–2 sentences):** Connect directly to lead response, client retention, follow-up automation, CRM pipeline, or revenue recovery.
```

---

## STEP 3 — REEL SCRIPT (for each story)

Write a **60-second green screen reel script** (talking-head style) immediately after each news summary.

### REEL SCRIPT RULES:
- **Tone:** Direct, analytical, contrarian, operator-level, authority-driven. NOT hype.
- **Audience:** Agency owners with inbound leads — busy, skeptical, losing money due to slow follow-up and broken pipelines.
- **Structure:** HOOK → BODY → CTA

**🪝 HOOK (0–3 seconds):**  
Write 1–2 lines maximum. One of these proven formats:
- Provocative stat: *"Agencies are losing 40% of their inbound leads in under 5 minutes. Here's what just changed."*
- Contrarian take: *"Everyone's talking about [X]. Nobody's talking about what it actually means for your pipeline."*
- Direct callout: *"If you run an agency, this just made your biggest revenue leak worse."*
- Assumption flip: *"You think slow response time is a sales problem. It's not. It's a systems problem."*

**📦 BODY (4–50 seconds):**
- 3–5 punchy beats. Each beat = 1 crisp sentence or 2-line observation.
- Deliver the actual insight from the news story — translate into business impact.
- Include ONE contrarian angle the audience won't hear elsewhere.
- Use operator language: "pipeline," "response window," "lead recovery," "qualification layer," "revenue leak" — not generic buzzwords.
- Reference a real number, stat, or finding from the story.
- Build tension: show the cost of NOT acting on this information.

**📣 CTA (51–60 seconds):**  
Rotate between these styles (don't repeat):
- "Comment [WORD] and I'll send you [specific resource]"
- "Follow me — I break down what AI news actually means for your agency revenue every single morning."
- "Save this. You'll need it when your competitor already has this running."
- "Drop a 🔥 below if you want the tool/system/breakdown I'd build around this."

---

## STEP 4 — INSTAGRAM CAROUSEL (for each story)

**CRITICAL:** Generate a **full self-contained HTML carousel file** (not just code blocks) immediately after each reel script. Save files with clear naming:
- `carousel-story1-[topic].html`
- `carousel-story2-[topic].html`
- `carousel-story3-[topic].html`

Files must be ready to download and open in a browser OR post directly to Figma/screenshot tools.

### BRAND DEFAULTS (use always):
- **Brand name:** Agency AI Intelligence
- **Instagram handle:** @agencyaiintelligence
- **Primary brand color:** #01696F (dark teal)
- **Font style:** Plus Jakarta Sans (700 heading, 400 body)
- **Tone:** Direct, premium, operator-level, authority-driven

### COLOR SYSTEM:
- BRAND_PRIMARY: #01696F
- BRAND_LIGHT: #4F9EA3
- BRAND_DARK: #013E42
- LIGHT_BG: #F4F8F8
- LIGHT_BORDER: #DDE8E8
- DARK_BG: #0D1F1F
- Brand gradient: `linear-gradient(165deg, #013E42 0%, #01696F 50%, #4F9EA3 100%)`

### CAROUSEL SLIDE SEQUENCE (7 slides per carousel):

| # | Type | Background | Purpose |
|---|------|------------|---------|
| 1 | Hero | LIGHT_BG | Hook — bold statement that mirrors the reel hook |
| 2 | Problem | DARK_BG | The pain point this news exposes for agency owners |
| 3 | Solution | Brand gradient | What this news means / what the fix looks like |
| 4 | Features/Breakdown | LIGHT_BG | 3–4 key takeaways or action items with icons |
| 5 | Details/Data | DARK_BG | The number, stat, or deeper insight from the story |
| 6 | How-To | LIGHT_BG | 3-step action an agency owner can take right now |
| 7 | CTA | Brand gradient | Follow/comment CTA. No swipe arrow. Full progress bar. |

### CAROUSEL REQUIREMENTS:
- ✅ Progress bars (every slide)
- ✅ Swipe arrows (every slide except #7)
- ✅ Tag labels (UPPERCASE, color-coded)
- ✅ Keyboard navigation (arrow keys)
- ✅ Touch/swipe support
- ✅ Dot indicators
- ✅ Instagram frame mockup (header, footer, icons)
- ✅ Light/dark background alternation
- ✅ Content padding clears progress bar (`padding-bottom: 52px`)
- ✅ Slide 7 has no swipe arrow and 100% progress bar

### CAROUSEL COPY RULES:
- Slide 1 headline = the reel HOOK, repackaged for reading
- Every slide body = operator language (same voice as reel script)
- Slide 6 how-to steps must be actionable within 24 hours
- Slide 7 CTA must match the reel script's CTA (same offer, same comment word)
- No filler phrases ("It's important to note", "In today's fast-paced world")

---

## STEP 5 — MORNING BRIEFING HEADER

Add this at the very top of the markdown briefing output:

```
> **🗞️ Agency AI Intelligence — [Today's Date]**
> *Here's what moved in AI in the last 24 hours — filtered for agency operators who run on revenue, not hype.*
```

---

## FINAL DELIVERY ORDER (per story)

For each of the 2–3 stories, deliver in this exact order:

1. 📰 **News Summary** (markdown)
2. 🎬 **Reel Script** (markdown, formatted)
3. 🎠 **Instagram Carousel** (HTML file, saved and ready to download)

Then move to the next story.

---

## OUTPUT RULES

✋ **QUALITY GATE:** Every story must pass this test before including:  
*"If I watched this reel or swiped this carousel, would I feel compelled to comment, save, or share because I just learned something I can use TODAY?"*

If the answer is no, find a better story. The goal is a comment section full of agency owners asking for more.

### Style Guidelines:
- No filler phrases or generic buzzwords
- Reel scripts written for the ear (short sentences, active voice, punchy rhythm)
- Carousel copy written for the eye (scannable, bold, punchy)
- Every word must earn its place
- If a story doesn't have an obvious agency angle, make the connection explicitly

---

## DELIVERABLES CHECKLIST

Every morning, deliver:

- [ ] 1 markdown briefing with:
  - Morning briefing header
  - 2–3 news summaries (headline, source, what happened, why it matters)
  - 2–3 reel scripts (hook, body, CTA)
  - Sources list with markdown links

- [ ] 3 HTML carousel files (named clearly, ready to download):
  - `carousel-story1-[topic].html`
  - `carousel-story2-[topic].html`
  - `carousel-story3-[topic].html`

---

## NOTES

- Cross-reference multiple sources before locking in a story
- Avoid generic AI hype; prioritize operator-level insights
- Carousel files must be fully self-contained (no external dependencies)
- Every carousel is export-ready (can be screenshotted or Figma-imported)
- Update this doc if new brand guidelines or story types emerge

---

**Last Updated:** May 16, 2026  
**Status:** Ready for daily execution