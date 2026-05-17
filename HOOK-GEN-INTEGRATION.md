# 🎣 HOOK GEN INTEGRATION

**Hook Gen is now integrated into your daily briefing automation.**

Every reel script automatically gets 10 ranked viral hooks generated, ready to post or test on your content.

---

## WHAT HOOK GEN DOES

Generates **10 ranked viral hooks** from any reel script using 5 proven angles:

- 🔴 **Disclaimer** (2 hooks) — Frame as insider/restricted knowledge
- 🟠 **Secret Reveal** (2 hooks) — Drop specific results upfront
- 🟡 **Contrarian** (2 hooks) — Challenge widely held beliefs
- 🔵 **Problem** (2 hooks) — Lead with pain point + escalate
- ⚫ **Negative/Loss Aversion** (2 hooks) — Stop harmful actions

**Ranking:** 1–10 by curiosity gap intensity (Rank 1 = strongest hook)

---

## HOW IT WORKS IN YOUR DAILY BRIEFING

### BEFORE (Old Flow)
1. News search
2. Reel script
3. HTML carousel
4. Email

### AFTER (New Flow with Hook Gen)
1. News search
2. Reel script
3. **✨ 10 ranked hooks (Hook Gen)**
4. HTML carousel
5. PNG export
6. Email

---

## HOOK GEN OUTPUT EXAMPLE

```
## 10 Ranked Hooks — Monaco CRM Replacement

| Rank | Type | Hook |
|------|------|------|
| 1 | 🔴 Disclaimer | I debated posting this because Salesforce sales teams don't want you knowing this exists. But Monaco just raised $50M and it's not stopping. |
| 2 | 🟠 Secret Reveal | Agencies are now closing deals 3x faster in the response window. Here's the exact AI system replacing their old CRM. |
| 3 | 🟡 Contrarian | Everyone thinks you need a massive CRM. But Monaco proves all you need is human-guided AI agents working 24/7. |
| 4 | 🔵 Problem | You're manually updating your CRM every week — and losing 40% of deals in the response window because of it. |
| 5 | ⚫ Negative | Stop managing your pipeline like it's 2015 until you see what human-guided AI agents can actually do. |
| 6 | 🔴 Disclaimer | Your biggest competitor is already testing this. They're not telling anyone because they want the unfair advantage. |
| 7 | 🟠 Secret Reveal | $50M just landed in Monaco's bank account in May 2026. Here's what that means for agencies still using Salesforce. |
| 8 | 🟡 Contrarian | You think slow response time is a sales problem. It's not. It's a systems problem Monaco solved in 6 months. |
| 9 | 🔵 Problem | Your team spends 10+ hours per week on manual CRM updates while human-guided AI exists and costs nothing. |
| 10 | ⚫ Negative | Never skip prospect research again before you understand what Monaco's AI agents are actually capable of. |

### Top 3 Recommendations
**#1 → Rank 1 (Disclaimer)** | **#2 → Rank 2 (Secret Reveal)** | **#3 → Rank 3 (Contrarian)**

### Reasoning for #1 Pick
The #1 hook creates an unresolvable curiosity gap: it frames this as insider knowledge that competitors don't want you to know. For an agency owner feeling competitive pressure, the "they're not telling anyone" angle triggers immediate stop-scroll. The specific mention of Salesforce teams and the $50M signal adds credibility and specificity.
```

---

## HOW TO USE HOOK GEN

### AUTOMATIC (In GitHub Actions)
Hook Gen runs automatically as part of your daily 12:00 PM UTC briefing.
- No manual setup required
- Hooks are generated with each reel script
- Delivered in your daily email

### MANUAL (Test/Create Ad Hoc)

**CLI Usage:**
```bash
node hook-gen.js "Your reel script here..."
```

**Example:**
```bash
node hook-gen.js "Your biggest sales competitor just got a system that works while you sleep. Monaco just raised 50M..."
```

**Output:** 10 ranked hooks in Markdown format

### NODEJS USAGE:
```javascript
const { generateHooks } = require('./hook-gen.js');

const reelScript = `Your reel script here...`;

generateHooks(reelScript).then(hooks => {
  console.log(hooks);
});
```

---

## HOOK GEN RULES (STRICT)

1. **Max 2 sentences** per hook
2. **Every hook MUST contain:** a specific number, timeframe, or concrete outcome
3. **Create an unresolvable gap** — viewer cannot answer without watching
4. **Never reveal the method** — only tease the result
5. **Write for agency owners,** not beginners
6. **No emojis** inside hook copy
7. **No vague language** — use specific figures always

---

## THE 5 ANGLES (DETAILED)

### 🔴 DISCLAIMER
Opens with a warning that frames content as restricted, risky, or controversial.

**Why it works:** Implies insider access. Creates FOMO.

**Structure:** "I debated posting this because [stakeholder] doesn't want you to know [result]."

**Examples:**
- "I debated posting this because Salesforce reps don't want agencies knowing about Monaco."
- "This video could upset your biggest competitors. That's why most people hide this."

---

### 🟠 SECRET REVEAL
Drops a surprising, specific result upfront. Withhold the explanation entirely.

**Why it works:** Results stop scrolls. Curiosity gap is massive.

**Structure:** "[Specific result] happened in [timeframe] — here's the exact [number]-step system."

**Examples:**
- "Agencies are closing deals 3x faster in 48 hours. Here's the exact AI system they're using."
- "Response times dropped from 6 hours to 12 minutes in 2 weeks. Here's how."

---

### 🟡 CONTRARIAN
Challenges the most widely held belief in the niche.

**Why it works:** Strong beliefs = strong resistance = strong watch.

**Structure:** "Everyone says [common belief]. That belief is [why it's wrong/costing them]."

**Examples:**
- "Everyone thinks you need a massive CRM. But Monaco proves you just need AI agents."
- "You think slow response = sales problem. It's a systems problem."

---

### 🔵 PROBLEM
Leads with a pain point the viewer already feels. Escalates immediately.

**Why it works:** Specificity to pain = instant relevance.

**Structure:** "You're [doing X] every week — and [painful consequence] is the direct result."

**Examples:**
- "You're manually updating CRM every week — and losing 40% of deals because of it."
- "Your team spends 10+ hours on follow-up — while AI does it in 60 seconds."

---

### ⚫ NEGATIVE (Loss Aversion)
Uses negative framing to stop harmful action. Triggers loss aversion.

**Why it works:** Fear of loss beats promise of gain (psychologically proven).

**Structure:** "Stop [action] until you [fix this] — or you're [specific loss]."

**Examples:**
- "Stop managing pipeline manually until you see AI agents work — or you're losing deals."
- "Never skip prospect research again before understanding what Monaco does."

---

## RANKING LOGIC

**Curiosity Gap Intensity** = How unresolvable is the hook without watching?

Rate each hook on 3 factors:
1. **Unresolvability:** Can the viewer answer the question without watching?
2. **Relevance:** How personally threatening/relevant to an agency owner?
3. **Specificity:** How concrete is the detail that makes it feel real?

**Rank 1** = Highest gap intensity (strongest hook)  
**Rank 10** = Lowest gap intensity (weakest hook)

---

## HOOK GEN REFERENCE LIBRARY (107 Structures)

Use these as raw material — adapt, never copy verbatim:

### Structure Library
1. Is it possible to [goal] [specific details/challenges]?
2. What makes [Specific Subject]'s [Specific Result] so [Positive Adjective]?
3. Never [action] again before you do this one thing
4. What if I told you that all you need is [timeframe] to [result]
5. It took me [X years] to learn this but I'll teach it to you in under 1 minute
6. When you get [result], here are the [#] things you must do immediately
7. If you don't have [resource], do [alternative] instead
8. If I woke up [pain point] tomorrow and wanted [dream result] by [timeframe], here's exactly what I'd do
9. Everyone tells you to [action] but nobody tells you how. Here's a [#]-second tutorial.
10. If you're [age/stage] and you don't want to end up [pain point] by [date], here's what to do

...plus 97 more proven structures (see full library in main instructions)

---

## INTEGRATION WITH DAILY BRIEFING

### Daily Workflow (Automated)

```
12:00 PM UTC
    ↓
Search for AI news
    ↓
Generate 2-3 news summaries
    ↓
Write reel scripts
    ↓
RUN HOOK GEN ← ← ← HERE (per script)
    ↓
Generate HTML carousels
    ↓
Convert to PNG
    ↓
Organize in folders
    ↓
Send email to iamjabirul@gmail.com
    ↓
Done ✅
```

### Email Delivery Includes:

```
briefing.md (contains):
  - News summaries
  - Reel scripts
  - 10 ranked hooks (per script)
  - Top 3 recommendations
  - Reasoning for #1 pick

story1/carousel.html
story2/carousel.html
story3/carousel.html

story1/carousel-preview-slide-*.png (7 slides)
story2/carousel-preview-slide-*.png (7 slides)
story3/carousel-preview-slide-*.png (7 slides)
```

---

## QUICK START

### Testing Hook Gen Locally

1. **Get your Anthropic API key** from https://console.anthropic.com/
2. **Set environment variable:**
   ```bash
   export ANTHROPIC_API_KEY="sk-ant-your-key-here"
   ```
3. **Run Hook Gen on a reel script:**
   ```bash
   node hook-gen.js "Your reel script here..."
   ```
4. **Get 10 ranked hooks back in 3-5 seconds**

### Using in Production (GitHub Actions)

Hook Gen runs automatically every day at 12:00 PM UTC.
- No setup needed
- Hooks are generated with each reel
- Delivered in your daily email
- Ranked by curiosity gap intensity

---

## COMMON PATTERNS TO AVOID

❌ **Vague hooks:**
- "This is insane" (no specificity)
- "Everyone should know this" (no gap)
- "You won't believe what happens" (no outcome)

✅ **Strong hooks:**
- "Monaco just raised $50M to replace Salesforce. Here's why 300+ agencies already switched." (specific number + outcome)
- "Response times dropped from 6 hours to 12 minutes in 48 hours. Here's the exact system." (specific timeframe + result)

---

## TESTING YOUR HOOKS

Before posting, test each hook against these criteria:

1. **Can the viewer answer the question without watching?** 
   - If yes, the gap isn't big enough

2. **Does it contain a specific number, timeframe, or outcome?**
   - If no, rewrite it

3. **Is it relevant to an agency owner?**
   - If no, it won't stop your scroll

4. **Would you save this reel?**
   - If no, the hook isn't strong enough

---

## HOOK GEN + REEL STRATEGY

**Rank 1 hook** = Your primary hook. Test this first.  
**Rank 2-3 hooks** = Backup options if Rank 1 underperforms.  
**Rank 4-10 hooks** = A/B test candidates for future variants.

**Best practice:** Post with Rank 1, monitor performance. If CTR < target, test Rank 2 on next similar content.

---

## DAILY BRIEFING + HOOK GEN = 3x CONTENT

Every reel gets:
- **1 reel script** (for voiceover)
- **10 hooks** (for testing)
- **1 carousel** (for slides)
- **7 PNGs** (for individual posts)

**Per day:** 3 complete content systems = **21 hooks available for testing** across 3 stories.

---

## SUPPORT & UPDATES

Hook Gen runs via Claude Opus (latest model). Updates automatically with each briefing.

If hooks quality drops:
1. Check ANTHROPIC_API_KEY is set
2. Verify reel script clarity (vague scripts = vague hooks)
3. Run manual test: `node hook-gen.js "your script"`

---

**Status:** ✅ Active and integrated into daily automation  
**Updated:** May 17, 2026  
**Frequency:** 12:00 PM UTC daily (automatic)  
**Deliveries:** iamjabirul@gmail.com