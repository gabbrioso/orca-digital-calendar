# Feature Landscape — Home Screen & Task/Rewards
**Context:** Orca Brands home calendar assessment · features mapped to the prototype audit's priority findings
**Prepared by:** Gabriel Brioso · August 2026
**Source:** Mobbin, live app screens

---

## How to read this

Each app below is a precedent for one or more audit findings — not a competitor to benchmark wholesale. Skylight and Hearth are the category; the apps here are borrowed from adjacent categories (family fintech, task managers, streaming, habit/language apps, loyalty programs) because that's where these specific problems have already been solved. Every feature lists what it does, which finding it answers, and what to lift for Orca, with the actual screen underneath it.

Priority findings, for reference:

1. No real home screen — the month grid is doing that job
2. Tasks are modelled as calendar events with mandatory start/end times
3. The rewards economy has no owner or approval model
4. No identity on the shared screen
5. Points exist on tablet but not mobile
6. The leaderboard ranks parents against young children

---

## Abode

Family super-app built around a single customizable widget grid per household — no calendar in sight.

- **Modular widget-grid home screen** — the home screen is a grid of independent cards (to-do list, a shared pet/game, a photo album, a movie poll, a word-game streak) that the household composes, not a data structure like a month. *Answers: Finding 1.* **Take for Orca:** the wall home screen shouldn't be a view onto the calendar — it should be a small set of live cards (today's claimed/unclaimed tasks, who's got what, a photo) that changes composition, not a grid that's mostly empty.

  [![Abode widget-grid home screen with Health, Doodle, Map, Album and Todo List cards](https://mobbin.com/api/mcp/short/ngdshqae)](https://mobbin.com/screens/b3fbd884-220f-4bd3-9867-4bde38143430)

- **Household name + avatar in the header, no per-screen login** — "Roasty Gang" and a single avatar sit above the grid; tapping the avatar is presumably how you switch whose view you're in. *Answers: Finding 4.* **Take for Orca:** identity can live in the chrome around the content, not as a gate in front of it — extend the existing colour-chip system into this same header slot.

- **Streak-bearing widgets sit next to purely social ones** — the word-game card carries a "Streak: 1" counter right in the grid, alongside a photo album and a to-do list with no gamification at all. *Answers: Finding 5 (partially), Finding 3.* **Take for Orca:** points don't need their own destination — a small streak or balance chip can live inside the task card itself, which also solves "invisible on mobile" by construction.

  [![Abode widget grid with a Pet card and a Lexico word-game card showing Streak: 1](https://mobbin.com/api/mcp/short/NjLFkUMB)](https://mobbin.com/screens/e61257ce-00e6-407c-824d-912ca9a84e1a)

## Greenlight

Kids' debit card and chores app; the closest structural analogue to what Orca's mobile app should be, because money, chores, and safety are all first-class nav destinations, not calendar sub-screens.

- **Home tab surfaces status, not a schedule** — notifications ("Activate card," "Complete invest profile"), spending balance, and a progress bar sit on Home; there is no calendar anywhere near it. *Answers: Finding 1.* **Take for Orca:** a home tab's job is "what needs a decision from me right now," which for Orca is unclaimed tasks and pending approvals — never a grid of dates.

  [![Greenlight Home tab with notifications, spending balance, and bottom nav Home/Accounts/Chores/Safety/Level Up](https://mobbin.com/api/mcp/short/cQyGHiwH)](https://mobbin.com/screens/7ea82a02-193c-4a6f-ae55-3cca33efc600)

- **Chores is its own bottom-nav destination, with allowance schedule attached** — "No chores due today," a jobs list, and "Weekly on Friday $15.00, Next payment on Aug 23" all live under one Chores tab, reachable identically from every screen. *Answers: Finding 5.* **Take for Orca:** if points/chores get a nav slot on tablet, mobile needs the identical slot — the fix for "points absent from mobile" is an IA rule, not a feature to bolt on later.

  [![Greenlight Chores tab showing no chores due today, Add job, and weekly allowance schedule](https://mobbin.com/api/mcp/short/45mTok6z)](https://mobbin.com/screens/03ce4a0b-ad29-45e2-af14-fd030a5b4ca5)

- **"Level Up" is separate from "Chores"** — gamification (badges/level) and task execution are adjacent but distinct nav items (visible in the bottom nav above). *Answers: Finding 3.* **Take for Orca:** don't fuse "did the chore" and "what you earned" into one card — separating them is what makes an approval step possible in between.

## Me+

Personal habit/task app; useful here purely for how it treats time.

- **Time defaults to "Anytime," not a clock picker** — the task-edit sheet has Date, Repeat, Time (defaulting to "Anytime"), Reminder, Tag, Goal, and Subtasks — the time field is one optional row among many, not the second thing you're forced to set after the title. *Answers: Finding 2, directly.* **Take for Orca:** "Wash the Dishes 8:00–8:30 PM" should be possible but never mandatory — a task's only required fields are what it is and who it's for; date, time, repeat, and reminder are all opt-in rows underneath.

  [![Me+ task edit sheet for "Buy groceries" with Time set to Anytime](https://mobbin.com/api/mcp/short/pIiMArU5)](https://mobbin.com/screens/91470e45-4c88-4d57-8391-7bca3c65247b)

## Asana

Enterprise task manager; included for the cleanest possible task-creation affordance.

- **Quick-add shows Unassigned + Due date as pills, no time granularity at all** — creating a task offers a date, not a start/end time; time only enters the picture if you deliberately add it later. *Answers: Finding 2.* **Take for Orca:** Create Task and Create Event should not share a form. A task's minimum viable shape is title + assignee + optional date — full stop. If Orca wants one shared creation sheet for engineering simplicity, the task path needs to visibly drop the time fields, not just make them optional and still shown.

  [![Asana quick-add task sheet with Unassigned and Due date pills, no time field](https://mobbin.com/api/mcp/short/dRjKMfBg)](https://mobbin.com/screens/9dce34a0-f3e3-416a-a302-ae50113dff56)

## Revolut (Challenges)

A banking app's peer-to-peer chore/dare feature, buried in its social tab — structurally, it's a reward with an owner.

- **Every challenge carries Name / Status / Frequency / Reward / Created by** — "Clean the oven, Status: Open, Frequency: One-off, Reward: $2, Created by: You," with Delete and Edit actions. *Answers: Finding 3, directly.* **Take for Orca:** this is close to the minimum data model the rewards economy needs — every reward-bearing task should carry who authored it, whether it's still open, and what it pays, visible on the object itself, not inferred from wherever it happens to render.

  [![Revolut Challenge details for "Clean the oven" showing Status, Frequency, Reward and Created by](https://mobbin.com/api/mcp/short/k4bPHbbN)](https://mobbin.com/screens/dec89aaa-a97e-448e-808f-aefed60efea1)

## Kit

A kids' pocket-money app that happens to solve two Orca findings in one small surface.

- **"Who's there?" — a locked "Boss" tile next to unlocked kid tiles** — the app-level identity screen is literally two icons: a padlocked "Boss" profile and a plain "Alex" profile, plus "Add kid." *Answers: Finding 4, directly.* **Take for Orca:** this is the shared-screen answer in its simplest form — parent identities are gated, child identities aren't, and the gate is a lock icon on the tile itself, not a separate login flow.

  [![Kit "Who's there?" screen with a locked Boss profile and an unlocked Alex profile](https://mobbin.com/api/mcp/short/fabws2QK)](https://mobbin.com/screens/65474c7d-3f9e-4cce-8dc4-57afeedeadb0)

- **Parent authors jobs and sets the payout before the child ever sees them** — "Add Alex's pocket money and jobs" lets a parent set regular pocket money, create required jobs, and see "Potential earnings" total before saving. *Answers: Finding 3, Finding 9.* **Take for Orca:** the rewards catalogue shouldn't ship as a fixed candy-to-bicycle list — it should be something a parent builds, the same way they build the chore list, with the payout visible at authoring time, not discovered at redemption.

  [![Kit "Add Alex's pocket money and jobs" flow with Create a job and Potential earnings](https://mobbin.com/api/mcp/short/FN17BZqo)](https://mobbin.com/screens/fe13786a-cbd1-4e76-915b-8540b8da51f1)

## Airwallex

A business-expense app; included for one specific, very clean approval-request pattern.

- **A pending request shows amount, category, requester, and dated Approve/Reject buttons** — "Awaiting approval — Requested by: Sam Lee — Approve / Reject." *Answers: Finding 3, directly.* **Take for Orca:** a completed chore that carries a payout should generate exactly this object on a parent's phone — not a silently-incrementing balance on the tablet. This is the piece the audit calls "the model underneath needs defining first," made concrete.

  [![Airwallex subscription request awaiting approval, with Requested by Sam Lee and Approve/Reject buttons](https://mobbin.com/api/mcp/short/hdsAhgiD)](https://mobbin.com/screens/94e0c040-22b2-4151-b2a9-029c5b2fcd54)

## GoHenry

Kids' debit card app; strong on separating *how* money is earned.

- **Allowance and Tasks are two different earning tracks on one progress bar** — "Allowance £10 / Tasks done £0 / To do £0.50," so a flat allowance and task-based earning coexist without one overwriting the other. *Answers: Finding 3.* **Take for Orca:** define whether points are a wage (guaranteed) or a bonus (earned) per member, because right now the prototype's stale-balance-after-redemption bug suggests the two are conflated in the data model, not just the UI.

  [![GoHenry earning breakdown showing Allowance, Tasks done, and To do on one progress bar](https://mobbin.com/api/mcp/short/Wj58UrXu)](https://mobbin.com/screens/0ecaacc9-e38b-42ea-aea0-63e3bb8452ef)

- **A banking-grade error state for a broken payout** — "Allowance was not paid yesterday morning. We'll try again soon," with a Top-up CTA. *Answers: Finding 3.* **Take for Orca:** treat a stale/incorrect balance as an error state to design for, the way GoHenry does, rather than something that silently ships as seen in the current Rewards page.

  [![GoHenry parent wallet with an "Allowance was not paid" error banner and Top up / Transfer actions](https://mobbin.com/api/mcp/short/UCtNYHFR)](https://mobbin.com/screens/94c3d114-5804-41f1-a763-46324a8237e8)

## Angi

Home-services app; one small pattern worth lifting wholesale.

- **"Done with this task?" confirmation before the checkmark commits** — checking a to-do doesn't instantly tick it; a sheet asks "Yes, check it off" or "Not yet." *Answers: Finding 3 (verification), and indirectly Finding 5 (audit item 11 — no undo).* **Take for Orca:** insert a confirmation step between tap and completion on the tablet specifically for reward-bearing tasks — cheap to build, and it's the natural seam where a "needs parent approval" branch can later hang.

  [![Angi home to-do list with a "Done with this task?" confirmation sheet](https://mobbin.com/api/mcp/short/unZ4hKL9)](https://mobbin.com/screens/309f6856-ed73-4b68-91ce-c278be25182d)

## Everyday Rewards, 7-Eleven, CAVA — loyalty redeem screens

Grouped because they all solve the same problem: a points balance shown next to a catalogue where affordability is enforced, not decorative.

- **Points balance is pinned in the header on every tab, not just a rewards screen** — Everyday Rewards shows "Points 0/2000" directly under the greeting on its Home tab. *Answers: Finding 5, directly.* **Take for Orca:** if a balance is only correct on one surface, it isn't a balance, it's a display artifact of that surface. The number needs one source of truth rendered identically on tablet and mobile.

  [![Everyday Rewards Home tab with Points 0/2000 shown under the greeting](https://mobbin.com/api/mcp/short/zOFt5O3M)](https://mobbin.com/screens/36d7db5b-4f52-4b40-93f4-fd84b603173c)

- **Redeem tiers visibly gate on affordability** — 7-Eleven's Redeem tab groups items by point cost (500 / 1000 / 1500) with an add "+" on items you can afford and a locked state on items you can't. *Answers: Finding 3, directly — this is the exact bug the audit caught (another member's balance shown as affordable, Redeem enabled regardless).* **Take for Orca:** affordability must be computed against the *viewing* member's real balance and disable the action, not just grey out the price.

  [![7-Eleven Redeem tab with items grouped by point cost and locked/unlocked states](https://mobbin.com/api/mcp/short/7ttl2Wer)](https://mobbin.com/screens/5fd04c4d-08bd-4ef8-9413-4302c8df11dc)

- **Redeem is a button with its own disabled state, per item, per member** — CAVA's reward list pairs every item with its own "Redeem" button rather than one global action. *Answers: Finding 3.* **Take for Orca:** after a redemption, only the redeemed card and the balance should change — every other card recomputes from the same balance, which fixes the "one card updates, the rest stay stale" defect at the data layer, not the animation layer.

  [![CAVA reward list with individual Redeem buttons per item](https://mobbin.com/api/mcp/short/14w2F9xk)](https://mobbin.com/screens/fecc1754-50b5-43f1-b001-7032d2f408d7)

## Netflix, Disney+, HBO Max, Paramount+, Peacock — profile pickers

The single most transferable pattern in this whole landscape: identity on a shared screen, without anyone logging in.

- **Large tappable avatar tiles per person, one padlock icon marks restricted profiles** — every one of these apps opens on "Who's watching?" with big avatars, a lock badge only on the profile(s) that need it, and an "Add Profile" affordance. *Answers: Finding 4, directly.* **Take for Orca:** this is architecturally identical to what the shared tablet needs — tap your colour/avatar to become "you" for this session, with a lock icon reserved for whichever profiles should require a PIN (i.e. parents, for redemption and approval — not kids, for claiming a task).

  [![HBO Max "Who's watching?" with a locked Sam profile and an unlocked Kids profile](https://mobbin.com/api/mcp/short/3drjgMdU)](https://mobbin.com/screens/f44beff7-45cf-4a89-b1b3-0fbeb8a2a6e1)

  [![Disney+ "Who's watching?" with locked Alex and Sam profiles and an Add Profile tile](https://mobbin.com/api/mcp/short/Me7V2Abj)](https://mobbin.com/screens/fbcb9fd4-1d7c-4aaf-9680-a1f7b671b47e)

  [![Paramount+ "Who's watching?" with a Kids badge and lock icon on Alex's profile](https://mobbin.com/api/mcp/short/pbpZTjHq)](https://mobbin.com/screens/5a3abcff-cf05-4fdf-bf2c-e4039c9189b8)

- **Peacock explicitly states the age rule at the point of friction** — "You must be 18+ years old to edit" appears directly under the account holder's profile, rather than in a settings page no one reads. *Answers: Finding 4, Finding 13 (PII/appropriate disclosure on a shared surface).* **Take for Orca:** whatever gates redemption or approval should say the rule out loud, in place, the moment a kid profile bumps into it — not fail silently or require reading documentation.

  [![Peacock profile screen stating "You must be 18+ years old to edit"](https://mobbin.com/api/mcp/short/mbFhFrWu)](https://mobbin.com/screens/1f00c35c-9ba6-4dd6-a18d-f07b2b272b48)

## Duolingo

Two unrelated screens in the same app solve two unrelated Orca findings.

- **Family plan screen lists every member with their streak count, side by side** — "Sam Lee 🔥5, Alex Smith 🔥849," with a Nudge action per member. *Answers: Finding 5 (partially).* **Take for Orca:** a single "family" surface that shows every member's current points at a glance — visible identically whether you're the parent checking in or a kid checking a sibling — is the antidote to points quietly existing on one device only.

  [![Duolingo family plan screen listing Sam Lee and Alex Smith with their streak counts and a Nudge button](https://mobbin.com/api/mcp/short/kC328Nov)](https://mobbin.com/screens/fd3e8e2e-0b82-4e2f-8223-b410a3e325f9)

- **Leagues group competitors by tier, with a promotion/demotion zone, not one global ranking** — "Sapphire League," a countdown, and a visible "Promotion Zone" line mean you're only ever ranked against people at your level, this week. *Answers: Finding 6, directly.* **Take for Orca:** stop ranking absolute points across ages entirely. A league/tier model — or simplest of all, per-age-band leaderboards — means a 5-year-old is never structurally positioned to lose to a parent for the same chocolate.

  [![Duolingo Sapphire League leaderboard with a Promotion Zone line](https://mobbin.com/api/mcp/short/mFHrK6YZ)](https://mobbin.com/screens/7015949b-ed19-42f7-9f94-c08794c95c8a)

## Mimo

Coding-education app; a second, cleaner instance of the same league mechanic, worth citing because the "locked future leagues" detail is one Duolingo's screen doesn't show as clearly.

- **Weekly Leaderboard shows the current league plus greyed-out locked leagues ahead of it** — "Wooden League," a countdown, and four locked league icons trailing off to the right, so progression is visible without ever comparing two different skill cohorts head-to-head. *Answers: Finding 6.* **Take for Orca:** if a family wants one shared "family leaderboard" feeling instead of separate age-band boards, this is the compromise — show the parents' and kids' tiers as adjacent, clearly-separate leagues on one screen, so the household still feels like one system without the numbers being comparable.

  [![Mimo Weekly Leaderboard in Wooden League with locked future leagues shown ahead](https://mobbin.com/api/mcp/short/LXtyGP3p)](https://mobbin.com/screens/81103f71-3ffb-4035-b4ef-1cd51050287e)

---

## Cross-cutting takeaway

No single app here is a family calendar competitor — that's the point. Skylight and Hearth built the category and inherited each other's UI conventions; the fixes for what's broken in Orca's prototype already exist, fully shipped, just one category over: fintech apps for the ownership/approval model kids' money apps have had to solve since day one, streaming apps for shared-screen identity, language/habit apps for age-fair competition. The concept work is less "invent a mechanic" and more "translate a proven mechanic onto a wall-mounted, kid-legible surface."

---

*Sources: Mobbin (live app screen library), screens embedded and linked inline per feature. If an image fails to load, the app name and screen description above it identify the source. Platform: iOS, current as of August 2026.*
