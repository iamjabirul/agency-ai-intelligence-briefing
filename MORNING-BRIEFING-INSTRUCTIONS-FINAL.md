# 🗞️ AGENCY AI INTELLIGENCE — MORNING BRIEFING ROUTINE (FINAL)

**Purpose:** Daily live web search for 2–3 high-signal AI news stories relevant to agency owners. Deliver curated news summaries, 60-second reel scripts, **10 ranked viral hooks via Hook Gen**, ready-to-post Instagram carousels, and HTML files every morning to iamjabirul@gmail.com via Brevo API.

**Frequency:** Every day at 12:00 PM UTC (automated via GitHub Actions)  
**Deliverables:** 
- 1 markdown briefing document (news summaries + reel scripts + ranked hooks)
- 10 viral hooks per reel script (ranked by curiosity gap intensity)
- 3 standalone HTML carousel files
- 3 PNG exports (1080×1350px, Instagram-ready)
- All organized in folders, attached to daily email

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

## STEP 4 — HOOK GEN (VIRAL HOOK GENERATION) ⭐ NEW

**CRITICAL:** After each reel script, immediately run the Hook Gen process to generate 10 ranked viral hooks.

### HOOK GEN PROCESS:

**INPUT:** The reel script from Step 3

**OUTPUT:** Exactly 10 ranked hooks (ranked 1–10 by curiosity gap intensity)

### THE 5 ANGLES (2 hooks each = 10 total)

**🔴 DISCLAIMER** (Hooks #1–2)
- Open with a warning that frames content as restricted, risky, or controversial
- Signal that revealing this will upset someone (agencies, competitors)
- Imply insider access or forbidden knowledge
- Example: "I debated posting this because [stakeholder] doesn't want you to know [result]."

**🟠 SECRET REVEAL** (Hooks #3–4)
- Drop a surprising, specific result upfront. Withhold the explanation
- Lead with outcome, never the method
- Always include a number, timeframe, or concrete result
- Example: "[Specific result] happened in [timeframe] — here's the exact [number]-step system behind it."

**🟡 CONTRARIAN** (Hooks #5–6)
- Challenge the most widely held belief in the niche
- Imply you know something others don't
- Attack the default assumption head-on
- Example: "Everyone says [common belief]. That belief is [why it's wrong/costing them]."

**🔵 PROBLEM** (Hooks #7–8)
- Lead with a pain point the viewer already feels
- Escalate the consequence immediately
- Name the exact frustration, then make it worse before offering relief
- Example: "You're [doing X] every week — and [painful consequence] is the direct result."

**⚫ NEGATIVE (Loss Aversion)** (Hooks #9–10)
- Use negative framing to stop the viewer from doing something harmful
- Triggers loss aversion powerfully
- "Stop", "Don't", "Never" openers
- Example: "Stop [common action] until you [fix this one thing] — or you're [specific loss]."

### HOOK GEN OUTPUT FORMAT:

```
## 10 Ranked Hooks — [REEL TITLE INFERRED FROM SCRIPT]

| Rank | Type | Hook |
|------|------|------|
| 1 | 🔴 Disclaimer | [hook] |
| 2 | 🟠 Secret Reveal | [hook] |
| 3 | [type] | [hook] |
| 4 | [type] | [hook] |
| 5 | [type] | [hook] |
| 6 | [type] | [hook] |
| 7 | [type] | [hook] |
| 8 | [type] | [hook] |
| 9 | [type] | [hook] |
| 10 | [type] | [hook] |

### Top 3 Recommendations
**#1 → Rank X (Type)** | **#2 → Rank X (Type)** | **#3 → Rank X (Type)**

### Reasoning for #1 Pick
[2–3 sentences only. Explain: what gap it creates, what emotion it triggers, and why the viewer cannot close the gap without watching. Be specific to the script content.]
```

### HOOK GEN RULES:

1. **Maximum 2 sentences per hook**
2. **Every hook MUST contain:** at least one of: a specific number, a timeframe, or a concrete outcome
3. **Every hook MUST create a gap** that only the content can close — the viewer cannot answer the question without watching
4. **Never reveal the method** in the hook — only tease the result
5. **Write for agency owners**, not beginners. Assume they know the basics. Hit them where it hurts professionally.
6. **No emojis inside the hook copy itself**
7. **No vague language:** replace "a lot", "many", "some", "really" with specific figures whenever possible

### RANKING LOGIC:

Rank all 10 hooks from strongest to weakest based on **CURIOSITY GAP INTENSITY**:
- How unresolvable is the question without watching?
- How personally threatening or relevant is it to an agency owner?
- How specific is the detail that makes the claim feel real?

**Rank 1 = highest gap intensity. Rank 10 = lowest.**

### NICHE CONTEXT FOR HOOKS:

You're writing for **Jabirul's audience:**
- Agency owners ($10K–$100K/month revenue)
- Pain points: lead response time, CRM inefficiency, dead lead recovery, response window delays
- Desires: faster pipeline velocity, automated follow-up, revenue recovery systems, AI Operators
- Language: Calm authority. Data-backed. Zero hype.

---

## STEP 5 — INSTAGRAM CAROUSEL (for each story)

**CRITICAL:** Generate a **full self-contained HTML carousel file** immediately after the hooks. Save files with clear naming:
- `carousel-story1-[topic].html`
- `carousel-story2-[topic].html`
- `carousel-story3-[topic].html`

Files must be ready to download and open in a browser OR screenshot each slide for Instagram.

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

## STEP 6 — PNG EXPORT (1080×1350px)

Convert each HTML carousel to PNG automatically:
- One PNG per slide (7 PNGs per carousel)
- 1080×1350px (Instagram standard)
- 2x pixel ratio (for crisp, high-res output)
- Lossless quality (zero design degradation)
- Organized in folders by story

**Files saved as:**
- `story1/carousel-preview-slide-1.png` through `slide-7.png`
- `story2/carousel-preview-slide-1.png` through `slide-7.png`
- `story3/carousel-preview-slide-1.png` through `slide-7.png`

---

## STEP 7 — MORNING BRIEFING HEADER

Add this at the very top of the markdown briefing output:

```
> **🗞️ Agency AI Intelligence — [Today's Date]**
> *Here's what moved in AI in the last 24 hours — filtered for agency operators who run on revenue, not hype.*
```

---

## FINAL DELIVERY ORDER (per story)

For each of the 2–3 stories, deliver in this exact order:

1. 📰 **News Summary** (Step 2)
2. 🎬 **Reel Script** (Step 3)
3. 🪝 **10 Ranked Hooks via Hook Gen** (Step 4) ⭐ NEW
4. 🎠 **Instagram Carousel HTML** (Step 5)
5. 🖼️ **PNG Slides** (Step 6)

Then move to the next story.

---

## EMAIL DELIVERY

**Subject:** 🗞️ Agency AI Intelligence — [Today's Date]

**Attachments (organized by story):**

```
story1/
├─ carousel.html
├─ carousel-preview-slide-1.png
├─ carousel-preview-slide-2.png
├─ carousel-preview-slide-3.png
├─ carousel-preview-slide-4.png
├─ carousel-preview-slide-5.png
├─ carousel-preview-slide-6.png
└─ carousel-preview-slide-7.png

story2/
├─ carousel.html
├─ carousel-preview-slide-1.png
... (7 slides)

story3/
├─ carousel.html
├─ carousel-preview-slide-1.png
... (7 slides)

briefing.md (full text + reel scripts + ranked hooks)
```

---

## OUTPUT RULES

✋ **QUALITY GATE:** Every story must pass this test before including:  
*"If I watched this reel or swiped this carousel, would I feel compelled to comment, save, or share because I just learned something I can use TODAY?"*

If the answer is no, find a better story. The goal is a comment section full of agency owners asking for more.

### Style Guidelines:
- No filler phrases or generic buzzwords
- Reel scripts written for the ear (short sentences, active voice, punchy rhythm)
- Carousel copy written for the eye (scannable, bold, punchy)
- Hooks written for the scroll (stop-scroll mechanisms, curiosity gaps, specificity)
- Every word must earn its place
- If a story doesn't have an obvious agency angle, make the connection explicitly

---

## AUTOMATED WORKFLOW (GitHub Actions)

Every day at **12:00 PM UTC**:

1. ✅ Search for top 2-3 AI news stories
2. ✅ Generate news summaries + reel scripts
3. ✅ Run Hook Gen to produce 10 ranked hooks per script
4. ✅ Generate HTML carousels
5. ✅ Convert to PNG (1080×1350px)
6. ✅ Organize in folders
7. ✅ Email everything to iamjabirul@gmail.com via Brevo API
8. ✅ Log completion

**Cost:** $0 (GitHub Actions free tier)  
**Uptime:** 99.9% (GitHub servers)  
**Manual intervention:** None (fully automated)

---

## DELIVERABLES CHECKLIST (Daily)

Every morning, deliver:

- [ ] 1 markdown briefing with:
  - Morning briefing header
  - 2–3 news summaries (headline, source, what happened, why it matters)
  - 2–3 reel scripts (hook, body, CTA)
  - **10 ranked hooks per script (via Hook Gen)** ⭐ NEW
  - Sources list with markdown links

- [ ] 3 HTML carousel files (named clearly, ready to download):
  - `carousel-story1-[topic].html`
  - `carousel-story2-[topic].html`
  - `carousel-story3-[topic].html`

- [ ] 21 PNG slides total (7 per carousel, 1080×1350px):
  - 7 PNGs for story 1
  - 7 PNGs for story 2
  - 7 PNGs for story 3

- [ ] All organized in folders, attached to email to iamjabirul@gmail.com

---

## NOTES FOR FUTURE RUNS

- Cross-reference multiple sources before locking in a story
- Avoid generic AI hype; prioritize operator-level insights
- Carousel files must be fully self-contained (no external dependencies)
- Every carousel is export-ready (can be screenshotted or Figma-imported)
- Hooks must create unresolvable curiosity gaps — viewer cannot answer without watching
- Write hooks for agency owners, not beginners
- Use Hook Gen reference bank of 107 proven structures as raw material, never copy verbatim
- Update this doc if new brand guidelines or story types emerge
- Hook Gen is REQUIRED for every reel script — no exceptions

---

**Last Updated:** May 17, 2026  
**Status:** Ready for automated daily execution via GitHub Actions + Hook Gen integration  
**Frequency:** 12:00 PM UTC daily  
**Deliveries:** iamjabirul@gmail.com