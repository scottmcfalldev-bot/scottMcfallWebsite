# LOG

## 2026-12-08 · Asheville Chamber as a channel for automation work
- **Done:** researched ashevillechamber.org, its member directory and calendar. 1,500+ members; tiers Essential $450, Growth $950, Innovation $2,000+, up to Signature $10,000+. Essential includes directory listing, referrals, monthly networking, Business Buzz news, and a seat in an industry-exclusive networking group. Directory: Consulting/Training has 47 members (mostly HR, coaching, strategy, M&A), Computer Software and Services has 16 (mostly managed IT/security). Only Smart Shawn Consulting (member since 2024) pitches automation/AI to small businesses. No AI or automation events on the chamber calendar; the 6 Jan 2027 Smart Series is "Introduction to Lean Problem-Solving Tools". Chamber spring 2026 Helene survey: 76% reported revenue loss, 34% have fewer staff than before.
- **Decided (recommendation, not yet Scott's call):** worth joining at Essential ($450) as a 6-month test; skip higher tiers and sponsorships for now.
- **Next:** Scott decides whether to join. If yes: ask Jessica Kanupp (membership) whether the networking-group seat for automation/AI is open and how Smart Series speakers are picked.
- **Ideas:** pitch a Smart Series session on finding bottlenecks; sponsorship guide PDF couldn't be read, so sponsor prices are unknown.

## 2026-11-12 · Calendly embed loading
- **Found:** the slow booking box is Calendly's side: their booking app waits on its own `api/booking/initial_settings` call (sometimes never finishes in the in-app browser, even on calendly.com directly). Our page loads their script in under 10ms.
- **Done:** `src/pages/index.astro`: preconnect to Calendly and widget.css moved into the head; the embed starts loading about a screen before the booking section; a calendar-shaped placeholder shows until the calendar has actually rendered (Calendly's `event_type_viewed`, or a `page_height` over 200px, with a 12s fallback); "Calendar slow to load? Open it in Calendly" link under the box. Build passes; checked in a local preview (calendar fades in, placeholder works, calculator popup still works).
- **Done (later):** committed and pushed to `minimal-motion` (1d1f60d).
- **Done (later):** merged to `main` (52920b6, Scott's OK); deploy passed and the live page has the placeholder and Calendly link.
- **Ideas:** swap the inline embed for a "Pick a time" popup button if it's still slow for visitors.

## 2026-11-10 · Pricing research for automation builds
- **Done:** Scott flagged that the site reads as one flat $2,500 for any build. That number was an unresearched ballpark from the 9 Nov plan. Researched market rates: an invoice-based rate card (54 operators, Jan–Jun 2026) puts intermediate builders at about $90–155/hr, simple flat-fee builds at $650–1,800, multi-step at $1,800–8,500, big rebuilds $8,500+, and "care" retainers at $650–1,200/mo. Agency guides put small-business setups at $1,500–5,000 per workflow. Recommended sized fixed quotes: Small $1,500–2,500, Standard $2,500–5,000, Large $5,000+ or phased. Each quote is estimated hours × ~$125 + 30% buffer, with written scope and changes priced separately. Keep $750/mo; founding offer becomes 40% off.
- **Done (later):** Scott approved. Site now says "First automation: From $1,500 … most run $1,500 to $5,000, fixed quote"; founding offer is 40% off the first build; FAQ cost and timing answers and the hero line match (`src/pages/index.astro`). Build passes; pricing section checked in the browser. Scott Social email in the tracker now says 40% off.
- **Waiting on:** Scott: OK to commit and push (updates PR #1).

## 2026-11-10 · First prospect list for automation services
- **Done:** Test batch of 12 small agencies/consulting firms (8–16 people) matching the plan's buyer, in `prospects/automation-prospects-2026-11-10.csv` (fit score, owner, signals seen on their site, first automation to pitch, opener). Every company's own site was fetched; I re-checked 5 of them myself. `prospects/` is gitignored because this repo is public. Top fits: Demo Duck, The Media Captain, Fresh Content Society.
- **Waiting on:** Scott: judge whether the list is good enough to repeat weekly.
- **Done (later):** Moved tracking to the Google Sheet [Scott Automation Consult](https://docs.google.com/spreadsheets/d/1QLoW0hzoEG2urPkLEU20rh1cgzm4arNYDuFhcNZhHUk/edit): "Prospects" tab (status, contact, signals, before-you-reach-out steps, humanized cold email per prospect, date sent, auto follow-up date that turns red when due) and a "Before you send" checklist (site check, Calendly question, CAN-SPAM signature, send ~10/day by hand, LinkedIn mutuals first). Nothing sent. The sheet is now the tracker; the CSV is the original snapshot.
- **Done (later):** Outreach blocks on Scott's Google Calendar (green, ET). This week: Wed 11 checklist 9:30–11, Thu 12 contact emails 9:30 and warm 50-name list with Lauren 1 PM, Fri 13 first sends 9:30. Weekly through Dec 18: Mon 9–10 names + drafts, Tue/Wed 9:30–10:30 sending, Thu 1–2 PM calls, Fri 3–3:30 scorecard + LinkedIn (Thanksgiving Thu/Fri skipped). All-day targets on Nov 20 (50 messages), Dec 4 (10 calls), Dec 18 (first build + kill-rule check). Lauren wasn't invited.
- **Decided (Scott, 10 Nov):** drop prospects that sell automation/AI/CRM work or talk openly about their own AI use. Checked all 12: The Media Captain (AI on homepage, HubSpot, custom dev) and Red Shark Digital (HubSpot consulting, integrations, "marketing automation agency") marked "Not a fit" (greyed out, kept for the record). Six have light AI mentions (mostly AI-search blog posts) and stay with a note in the Notes column; Epipheo may own an AI video tool, so check before sending. 10 prospects left. Rule saved to Claude memory.
- **Waiting on:** Scott: find contact emails, work the checklist, send. Epipheo needs a contact name before sending.
- **Next:** if yes, set up a weekly scheduled run that adds 10 more to Asana (Asana connector needs re-authorizing via /mcp). Cold list is a supplement; the warm 50-name list still comes first.
- **Ideas:** opener hooks found: Triangle2's team-page email link goes to their web designer; Demo Duck and Wienot Films hire VO talent.

## 2026-11-10 · New Calendly link
- **Done:** headings switched to Manrope; demo video now swaps wide/phone cut on resize (was staying tall on desktop). Live via PR #3, deploy c5554e6 checked. The local log commit b3e0e80 was left out on purpose (adds prospect detail to the public repo).
- **Done:** demo video's example client renamed from Acme to McFall Prod (both cuts re-rendered).
- **Done:** new design live on scottmcfall.com. PR #1 merged 4:29 pm; PR #2 (building background, smaller animation, log) merged after, deploy 3622c36 succeeded and live site checked. Closes "Lauren: review PR #1" and "OK to merge".
- **Done:** faded black-and-white brick building behind the hero, down to the strand band (`public/hero-building.webp`, 146 KB; photo by Nick Wood, free Unsplash license, unsplash.com/photos/zvMu2ypehHM).
- **Done:** booking calendar and the calculator's booking popup now use `calendly.com/scott-scottmcfall/30min` (was `scottmcfall/30min`). Checked both open the new event; no Calendly settings changed.
- **Done:** Calendly event Question 1 reworded to "What's eating your team's week?" (multi-line, optional). Tested: the calculator summary pre-fills it. Closes the old "add a custom question" item.
- **Next (Scott):** optionally rename the event "30 Minute Meeting" to "Free call".
- **Waiting on:** Scott: OK to push to PR #1.

## 2026-11-10 · Shorter, punchier copy + photo in hero
- **Done:** new headline "Stop doing the same work twice." with Scott's photo to the right (`public/scott.jpg`); one-line subhead; every section heading and line cut down (offer, calculator, 14 work rows, booking, FAQ). Modelled on fearlessorganizationscan.com's short hero. Pushed to PR #1; preview link updated. Build passes; checked desktop and 375px.
- **Done (later):** removed AI mentions (FAQ, schema). Calculator moved down to just above booking. Booking now leads with the Calendly calendar; the form is a small "Not ready to book? Send a note." box beside it.
- **Next (Scott):** rename the Calendly event from "30 Minute Meeting" to "Free call" so it matches the page.
- **Waiting on:** Lauren: review PR #1 / preview. Scott: OK to push the new commits to PR #1; a higher-res photo (current one is 388x500, a little soft on retina screens).

## 2026-11-09 · Minimal layout with motion and demo video
- **Done:** Scott found the split-stage redesign had too much wasted space. Built a minimal, compact version on branch `minimal-motion` (not committed): about 3.4 screens tall on desktop instead of 11.9. Hero has a 10-second demo video (`public/demo.mp4`, 165 KB, rendered from code by `scripts/demo-video/render.mjs`) of one update landing in five tools; below it a live canvas band where five strands merge into one. Offer and work are tight ledgers, FAQ is an accordion, calculator numbers glide. Copy, prices, calculator → Calendly handoff and form kept. `npm run build` passes; checked desktop and phone.
- **Done (hero v2):** demo video redrawn wider (1920x768, 364 KB) with a color per tool and the text each tool receives; it now sits full width directly under the headline. The strand band uses the same five colors merging into one green line.
- **Done (phone cut):** screens up to 640px wide now get a taller version of the video (`public/demo-m.mp4`, 1080x1620, 451 KB) with larger type: the update card on top, the five tools stacked below. `render.mjs` renders both cuts from the one `scene.html`. Build passes; checked at 375px (plays, no sideways scroll) and desktop still gets the wide cut.
- **Done (work section):** "Things I've built" grew from 5 to 14 entries pulled from `~/Coding` (monthly stats dashboard, competitor tracker, news digest, clip finder, archive chat, bulk title review, outreach list builder, lunch-menu email, Mouth Drummer). Filter chips keep it compact (Highlights shows 6). A calculator task that matches a past build now links to it.
- **Waiting on:** Scott: confirm he's fine describing the Greatness Media internal tools publicly (no numbers or client data are shown). Left out on purpose: the catalog audit (still being built, and it's McFall's sales opener), the YouTube trainer, family tree, Scottify.
- **Done (10 Nov):** committed (5509b46), pushed `minimal-motion`, opened [PR #1](https://github.com/scottmcfalldev-bot/scottMcfallWebsite/pull/1). Preview for Lauren: https://claude.ai/artifact/QEeYng4BsMaFFaci4Yv7Mk (Calendly embed doesn't load in the preview; it does on the real site).
- **Waiting on:** Lauren: review PR #1 / preview (since 10 Nov). Then Scott: OK to merge, which deploys live.
- **Next:** not tested on a real iPhone. The video is a coded animation, not filmed footage; filmed or AI-generated footage needs a kie.ai key.

## 2026-11-09 · Scroll-craft redesign of scottmcfall.com
- **Done:** Rebuilt the page as a "split stage" on branch `scroll-craft-redesign` (not committed): by-hand paper on the left, automated forest on the right, a fixed divider carrying the labels, booking button and a live hours readout. Peak: the visitor's own calculator tasks slide across the line and the hours count down. Close: paper side folds away into the priced offer. Copy, prices, calculator → Calendly handoff, form and FAQ kept. No imagery (no kie.ai key). Brief: `scrollcraft/builds/scottmcfall/BRIEF.md`. Scroll harness clean on desktop, phone and reduced motion; `npm run build` passes.
- **Closes:** the earlier "review copy, OK to commit" item: that version is live on main (3626e36).
- **Waiting on:** Scott: look at the redesign locally (`npm run build && npm run preview`), then decide whether to merge it into main.
- **Next:** if imagery is wanted later, set `KIE_AI_API_KEY` in the skill's `.env` and generate paper/desk plates for the hero. Not tested on a real iPhone yet.

## 2026-11-09 · First automation clients: plan + site rewrite
- **Done:** Plan approved (buyer: agencies & consulting firms, 5–30 people; free bottleneck call → $2,500 fixed build → $750/mo Keep It Running; 3 founding spots at $1,500 for a case study). Plan: `~/.claude/plans/background-from-the-session-wobbly-summit.md`. Site rewritten around it in `src/pages/index.astro` and `src/layouts/Layout.astro`: new hero, agency pain points, priced offer section, calculator → Calendly popup with results attached, Formation as lead case study (numbers marked estimated), new FAQ (cost, data safety, tools, what if it breaks). `npm run build` passes; checked desktop and phone. Not committed.
- **Waiting on:** Scott: review the copy, then OK to commit and push (since 9 Nov).
- **Next:** Week 1: build the 50-name list with Claude (voiceover clients, Greatness/JJ, Formation, Naomi, friends and family who know agency owners); send 25 messages, each run through humanizer. Ask Formation and JJ's team for named intros. Track messages/replies/calls/builds in an Asana section beside Goldmine.
- **Next (Scott):** add a first custom question to the Calendly 30-min event so calculator results show up on the booking; send any real numbers for JJ's calculator or School of Greatness; get a lawyer to review the client agreement before taking a 50% deposit.
- **Ideas:** weekly LinkedIn before/after post; referral partners (OBMs, fractional COOs, agency bookkeepers) at ~10% of the first build. Kill rule: 50 messages + 10 calls with zero builds → re-plan buyer or offer.
