# UX Strategy — Orca Home Calendar
**Scope:** Home screen + Task/Rewards page, mobile and tablet
**Prepared by:** Gabriel Brioso · August 2026
**Synthesizes:** `orcaprototypeaudit.md`, `skylighthearthteardown.md`, `orca-feature-landscape.md`

---

## 1. Outline of Research

This document synthesizes three separate research passes into one strategy. Each was scoped and run independently; this document is where they get reconciled into direction.

**1. The Orca Prototype Audit** (`orcaprototypeaudit.md`) — a screen-by-screen review of ~20 existing Orca screens across mobile (Task, Create/Edit Task, Task Detail, Family, Rewards) and tablet (Calendar dashboard, Task page, Family/Leaderboard/Rewards). Static screens only — no interaction, onboarding, or idle/screensaver state was available to review. This is the ground truth for *what's actually built*.

**2. The Competitive Teardown** (`skylighthearthteardown.md`) — a positioning and structural analysis of Skylight and Hearth, the two products defining this category, drawn from product pages, Forbes Vetted, Consumer Reports, The Quality Edit, Cybernews, TechCrunch, and customer reviews across Amazon, Walmart, and Trustpilot. This is the ground truth for *what the category has already tried, and where it's still weak*.

**3. The Feature Landscape Analysis** (`orca-feature-landscape.md`) — a Mobbin survey of 13 apps outside the category (family fintech, task managers, streaming services, habit/language apps, loyalty programs) whose shipped features answer the audit's priority findings directly. This is the ground truth for *what a working solution actually looks like on a screen*, borrowed from wherever it's already been solved.

**How they connect:** the audit names the problems; the teardown explains why the category carries the same problems (or adjacent ones) and where the market gap is; the landscape shows proven, shippable answers translated from other categories. Chapters 2, 5, and 6 below summarize each source in turn — read the source documents directly for full detail and screenshots. Chapters 3, 4, 7, and 8 are new synthesis: they don't exist in any single source document, only in the combination of all three.

**Caveat carried forward from the audit:** two distinct visual systems appear in Orca's tablet screens (a blue/grey utilitarian build and a pastel/emoji build with points). This document treats the pastel/points build as current, per the audit's judgment call — confirm before presenting.

---

## 2. Orca App Audit

*Full detail: `orcaprototypeaudit.md`. Condensed here with a pointer to which problem statement (Chapter 3) each finding feeds.*

### The five findings that matter most

1. **There is no home screen.** The month grid is doing that job. On a wall device, a month view is close to zero information — most cells are empty, today's cell is empty, and the two things a family needs at 7am (who's doing what today, what's left) sit behind a tap into a dismissible "Today" overlay.
2. **The rewards economy doesn't hold together.** The Rewards page scoped to one member (0 pts) shows another member's balance as affordable, with Redeem enabled. After a redemption, one card updates and the rest stay stale, and the deduction doesn't match the item's cost.
3. **Tasks are events wearing a checkbox.** Create Event and Create Task are the same form, field for field, and chores carry mandatory start *and* end times ("Wash the Dishes 8:00–8:30 PM") — importing Skylight's most-complained-about friction directly.
4. **Mobile and tablet are different products with different data.** Points exist on tablet and are entirely absent from the mobile Task page. Nav diverges (mobile: Calendar/Task/Family/Photos/Settings; tablet: Home/Calendar/Task/Family/Meals/Settings/Screensaver).
5. **Nobody knows who's tapping.** The shared screen has no identity gate, no approval step, and no parental lock. Anyone can tick anyone's chore and bank points that convert to real value.

### Full findings, by severity

| # | Finding | Sev | Feeds |
|---|---|---|---|
| 1 | Month grid is the default/home view; "Today" is a dismissible overlay, not persistent | High | P1 |
| 2 | Weather emoji repeated on all 30 cells; event chips small; most cells empty | High | P1 |
| 3 | Task = event: identical creation forms, mandatory start/end times | High | P2 |
| 4 | Rewards affordability shows the wrong member's balance; stale cards after redemption; deduction ≠ cost | High | P3 |
| 5 | No identity on the shared screen; no approval; no parental lock | High | P4 |
| 6 | Points/rewards absent from mobile Task page entirely | High | P5 |
| 7 | Nav differs across platforms (Photos vs Home/Meals/Screensaver) | Med | P5 |
| 8 | Leaderboard ranks parents against children; new member enters last at 0 pts | Med | P6 |
| 9 | Rewards catalogue is fixed and generic (candy → bicycle); no parent authoring, no history, no expiry | Med | P3 |
| 10 | Task columns are one-per-member; overflow already visible at 5 members | Med | P1 |
| 11 | Completion = checkbox → green tick. No celebration, no streak, no undo | Med | P3 |
| 12 | "Private" toggle on tasks, "Public" in detail — undefined on a shared wall device | Med | P4 |
| 13 | Family view displays full legal names and email addresses | Med | P4 |
| 14 | Mixed icon languages: emoji, line icons, 3D app tiles | Low | Appendix |
| 15 | Colour is the sole carrier of member identity; red/green pairings | Low | Appendix |
| 16 | Day view renders two unlabelled columns; purpose unclear | Low | Appendix |
| 17 | Month grid dates are out of order in week 1 (defect, present across builds and mobile) | Low | Appendix |
| 18 | Meal plan appears in Today panel *and* as a separate Meals nav item; relationship undefined | Low | Appendix |

### What's already good — build on it, don't replace it

- **Member colour system** is strong and consistently applied across chips, event cards, task cards, and profiles — the backbone of a no-login identity model.
- **Per-member task columns on tablet** are the right instinct for a shared screen: parallel, not nested, no drilling.
- **Add-member-without-email** is a real insight for a product where half the household can't have an email address.
- **"Send Gifts"** — transferring points between members — is a mechanic neither Skylight nor Hearth has. Undercooked, but it's the seed of something real.
- **Persistent time/date/wifi in the tablet header** is the correct instinct for an always-on appliance.

### Presentation note

Audits of a client's own prototype are high-risk in an assessment room. Lead with what's already good (above); present problems as opportunities you'd take on, not defects you caught; keep the Low-severity items (including the date-ordering defect) in an appendix or a single closing line rather than the main narrative.

---

## 3. Problem Statement/s

Six problems, derived from the audit and sharpened against where the teardown shows the category has (or hasn't) solved the same thing. Each is written as *who* needs *what*, and *why the current design fails them*.

**P1 — No home.** The family arrives at the wall screen needing an answer to "what's happening today and what's left," but the default view is a month grid built for a different question ("what's coming up this month"). The information they need exists in the product; it's one tap deeper than the surface that's always on.

**P2 — Tasks aren't events.** A parent adding "empty the dishwasher" is forced through the same form as scheduling a dentist appointment, including a mandatory end time for a task that doesn't have one. This isn't a missing feature — it's a category error carried over from the calendar this product is trying to stop being.

**P3 — The economy has no owner.** A child completing a chore and a parent approving it are treated as the same event, or no event at all — the audit found a member's balance leaking into another's affordability check, and a redemption updating one card while the rest of the app quietly disagrees. There is no single, authoritative model of who earned what, who signed off, and what's left to spend.

**P4 — No one knows who's touching the screen.** The tablet has member profiles and a colour system, but nothing that gates or attributes an action to a person — any child can tick any chore, claim any reward, or read another member's full legal name and email off the Family screen.

**P5 — Mobile and tablet are two products.** The audit's clearest structural finding: points and rewards exist on the tablet and nowhere on the phone, and the two surfaces don't even agree on navigation. Parents do their real management on the phone (per the teardown, true of both competitors too) — which means the engagement loop Orca is betting on is invisible where the decisions actually get made.

**P6 — The leaderboard isn't fair by design.** Ranking a parent against a five-year-old on one absolute point scale for the same reward isn't a UI bug, it's a positioning problem: the game is unwinnable for the youngest player by construction, and a new member starts already last.

---

## 4. Design Objectives

One objective per problem — these are what the recommendations in Chapter 8 are accountable to.

| # | Objective | Answers |
|---|---|---|
| O1 | Design an idle-state-first home screen for the wall display that answers "what's today, what's left, who's got it" in one glance — no tap required. | P1 |
| O2 | Decouple task creation from event creation. A task's only required fields are what it is and who it's for; time, date, and repeat are optional rows underneath, never mandatory. | P2 |
| O3 | Define the rewards economy end-to-end — authorship, approval, redemption, expiry, and a single source of truth for balance — before designing any one screen inside it. | P3 |
| O4 | Give the shared screen a lightweight identity model: who's touching it, what they can do, what needs a parent PIN — without requiring anyone to log in. | P4 |
| O5 | Treat the phone as the primary editor and the wall as the appliance. Any data type that exists on one surface (points, chores, approvals) must exist, and behave identically, on the other. | P5 |
| O6 | Replace the single global leaderboard with a fairness-aware competition model — cohorts, streaks, or self-referential progress — so no member is structurally set up to lose. | P6 |

---

## 5. Competitive Analysis: Skylight and Hearth

*Full detail: `skylighthearthteardown.md`. Condensed here to what feeds the strategic pillars in Chapter 7.*

### Positioning

| | **Skylight** | **Hearth** |
|---|---|---|
| Sells | Visibility — everything the family is doing, readable across the room | Independence — kids move through their own day without being told |
| Primary user | The scheduling parent | The child, with the parent as administrator |
| Metaphor | The fridge, upgraded | The nursery wall chart, upgraded |
| Price | ~$170–$715 device + ~$79/yr Plus | ~$599–$699 device + ~$9/mo membership |
| Paywall line | Core calendar, tasks, lists free; **rewards, meal planning, AI import, photo screensaver** paid | Calendar and profiles free; **task management itself, routines, rewards** paid |

**Read:** Skylight optimizes for the moment of *seeing*. Hearth optimizes for the moment of *doing*. Neither owns the moment of *deciding* — that's the gap Orca is positioned to take.

### Structural model

Both split into a shared wall appliance and a personal companion app, and both admit the same asymmetry: parents do nearly all their real management on the phone, while the wall is for glancing and for kids tapping. Sync (Google/Apple/Outlook, plus Cozi/Yahoo on Skylight) is table stakes for both. The live battleground is **capture** — turning a school PDF or a photo of a handout into an event — and both paywall it.

### Where each is strong

**Skylight:** legibility at distance; fast setup; colour-coded profiles are instantly parseable; an event can belong to multiple people; unmatched distribution and price ladder; Disney/Pixar licensing.

**Hearth:** routines auto-advance step to step, so a five-year-old can run a bedtime sequence unaided; icons over text serves pre-readers and neurodivergent kids; confetti/streaks/coins make completion feel like an event; emotional check-ins are a real differentiator; the object looks like furniture.

### Where each is weak — the opportunities

| Weakness | Opportunity |
|---|---|
| The paywall sits on the wrong side of the value (rewards, even task management, behind a subscription on a $400–700 device) | Free tier should include the loop that makes the device *work*; monetize convenience, not motivation |
| Skylight is parent-first; kids don't naturally engage | A kid-legible mode on the same shared screen — the child's next action, not the family's data |
| Adoption, not features, is the failure mode | Design an onboarding and idle state that recruit the second parent and the kids, not just the buyer |
| Editing on the device is clumsy (awkward time entry, mandatory end times) | Make the tablet excellent for *committing* (claim, complete, drag-to-reschedule) and forgiving on *composing* |
| Rigid, limited-customization layouts | Let the wall screen change by time of day rather than by user config |
| Sync covers work; it doesn't cover "swim moved to 4:30" | Fast in-context edits; capture from the phone in under five seconds |
| Rewards don't age — star systems lose pull as kids grow | Let the system graduate: rewards → streaks → shared accountability → plain visibility |

### Working thesis

*Skylight tells the family what's happening. Hearth tells a child what's next. Nobody tells the household who's got it.* Neither product redistributes the household's mental load — they only display it. That's Orca's opening.

---

## 6. Landscape Analysis

*Full detail with screenshots: `orca-feature-landscape.md`. 13 apps surveyed on Mobbin, grouped here by which objective they answer.*

| App(s) | Pattern | Answers | Takeaway |
|---|---|---|---|
| **Abode** | Modular widget-grid home screen; household name + avatar in header | O1, O4 | The home screen is a live composition the household builds, not a data structure like a month |
| **Greenlight** | Status-first Home tab; Chores as its own bottom-nav slot alongside Accounts/Safety/Level Up | O1, O5 | If points/chores get a nav slot on tablet, mobile needs the identical slot — this is an IA rule, not a feature |
| **Me+** | Task time field defaults to "Anytime," one optional row among many | O2 | A task's only required fields are what it is and who it's for |
| **Asana** | Quick-add task shows Unassigned + Due date pills, no time field at all | O2 | Create Task and Create Event should never share a form |
| **Revolut (Challenges)** | Every reward-bearing item carries Name / Status / Frequency / Reward / Created by | O3 | The minimum data model a reward-bearing task needs, visible on the object itself |
| **Kit** | "Who's there?" locked parent tile next to unlocked kid tiles; parent authors jobs + payout before the child sees them | O3, O4 | Identity and authorship solved in one small, kid-legible surface |
| **Airwallex** | Pending request shows amount, requester, Approve/Reject | O3 | The exact object a completed chore should generate on a parent's phone |
| **GoHenry** | Allowance and task-earning shown as two separate tracks; banking-grade error state for a broken payout | O3 | Wage vs. bonus needs to be a modeled distinction, not conflated |
| **Angi** | "Done with this task?" confirmation before the checkmark commits | O3 | A cheap seam where a "needs approval" branch can later hang |
| **Everyday Rewards / 7-Eleven / CAVA** | Points balance pinned in every tab's header; redeem buttons disable per-item based on real affordability | O3, O5 | A balance that's only correct on one surface isn't a balance — and affordability must be computed live, not decorative |
| **Netflix / Disney+ / HBO Max / Paramount+ / Peacock** | "Who's watching?" — large avatar tiles, a padlock only on profiles that need one | O4 | The single most transferable pattern here: identity on a shared screen, no one logs in |
| **Duolingo** | Family screen lists every member's streak side by side; Leagues rank only within a tier, with a promotion zone | O5, O6 | Points visible identically to every member, and competition scoped to peers, not the whole household |
| **Mimo** | Weekly Leaderboard shows the current league plus locked future leagues | O6 | Progression visible without ever comparing two skill cohorts head-to-head |

**Cross-cutting read:** none of these are calendar competitors. The fixes for what's broken in Orca's prototype already exist, shipped, one category over — fintech apps for the ownership/approval model, streaming apps for shared-screen identity, language/habit apps for age-fair competition. This is translation work, not invention.

---

## 7. UX Strategic Pillars

Six pillars, each built from all three research streams. These are the design language for the whole concept — every recommendation in Chapter 8 should trace back to one.

### Pillar 1 — The wall is an appliance, the phone is an editor
Not one layout at two breakpoints. Different users, distances, and postures do different jobs: composing (creating, assigning, setting a payout) belongs on the phone; committing (claiming, completing, glancing at status) belongs on the wall. *Built from:* teardown implication #1; audit findings 6–7 (mobile/tablet as different products); Greenlight's nav-parity model.

### Pillar 2 — Design the idle state first
The wall screen is untouched roughly 95% of its life. What it shows at 7am versus 9pm *is* the product — not a config screen no one opens. *Built from:* teardown implication #2; audit findings 1–2 (month grid as default); Abode's composed widget-grid home.

### Pillar 3 — Identity without login
Colour and avatar already carry the whole model on Orca's tablet — extend that into a deliberate answer for "who is tapping," gated only where it needs to be (parent actions), never in front of a kid claiming a task. *Built from:* teardown implication #3; audit findings 5, 12, 13; Kit's "Who's there?" and every streaming app's profile picker.

### Pillar 4 — An economy needs an owner
Every point-bearing action needs an author, a status, and an approver, with one source of truth for balance rendered identically everywhere it appears. This is a data-model decision to make before any rewards screen gets designed. *Built from:* teardown implication #5; audit finding 4, 9, 11; Revolut, Airwallex, Kit, GoHenry, and the loyalty-app redeem patterns.

### Pillar 5 — Redistribute the load, don't just display it
Both competitors show the household's mental load; neither redistributes it. Unassigned work, one-tap claiming, and visible balance between adults is unclaimed territory — and it speaks directly to the buyer, not just the kids. *Built from:* teardown implication #4; audit's "Send Gifts" insight and per-member columns.

### Pillar 6 — Rewards that graduate, competition that's fair
A star system that treats a five-year-old and a parent identically doesn't scale with the family, and ranking them against each other isn't a UI bug — it's a positioning failure. Competition should be scoped to peers now; the reward model should be built to graduate (rewards → streaks → shared accountability → plain visibility) later. *Built from:* teardown implication #7 ("rewards don't age"); audit finding 8; Duolingo Leagues and Mimo's tiered leaderboard.

---

## 8. Design Recommendations

Organized by surface. Each recommendation cites the objective and pillar it serves, and the landscape precedent it's drawn from.

### Tablet — Home Screen

- Replace the month grid as the default view with a composed status screen: "Today," "Unclaimed," and a collapsed week-at-a-glance — the calendar remains one tap away, but it is no longer the front door. *(O1 · Pillar 2 · cf. Abode, Greenlight)*
- Add the avatar/colour switcher to the persistent header as the identity layer — extend the existing colour-chip system rather than adding a login screen. *(O4 · Pillar 3 · cf. Kit, streaming profile pickers)*
- Let the screen's composition change by time of day: morning surfaces today's tasks and who's headed out; evening surfaces tomorrow's prep and the meal plan. *(Pillar 2, teardown weakness "rigid layouts")*
- Carry forward what's already working: persistent time/date/wifi header, per-member columns, the colour system. Don't rebuild what the audit already flagged as strong.

### Tablet — Task/Rewards Page

- Split Create Task from Create Event. A task requires only a title and an assignee; time, date, and repeat are optional rows underneath, never a blocking step. *(O2 · cf. Me+, Asana)*
- Insert a lightweight confirmation ("Done with this?") before a reward-bearing task commits — cheap to build now, and the exact seam where a "needs parent approval" branch hangs later. *(O3 · Pillar 4 · cf. Angi)*
- Give every reward-bearing task ownership metadata, visible on the card itself: created by, status (open / claimed / pending approval / done), payout. *(O3 · Pillar 4 · cf. Revolut, Airwallex)*
- Make the rewards catalogue parent-authored instead of fixed — a parent builds it the way they build the chore list, with payout set at authoring time. *(O3 · Pillar 4 · cf. Kit, GoHenry)*
- Fix affordability at the data layer: compute against the viewing member's real balance, disable (not grey out) what they can't afford, and recompute every card — not just the redeemed one — on any redemption. *(O3 · Pillar 4 · cf. Everyday Rewards, 7-Eleven, CAVA)*
- Replace the single ranked leaderboard with cohorts — parents compared to parents, kids to kids — or default to a self-referential streak/progress view, with head-to-head ranking as opt-in. *(O6 · Pillar 6 · cf. Duolingo Leagues, Mimo)*

### Mobile — Home Screen

- Give mobile a real home tab with the same job as the tablet's: status, not schedule. Unclaimed tasks, pending approvals, and today's claimed items — not a calendar. *(O1, O5 · Pillar 1 · cf. Greenlight Home)*
- Put the points/rewards balance in the same nav slot on mobile that it occupies on tablet — parity as an IA rule, not a follow-on feature. *(O5 · Pillar 1 · cf. Greenlight Chores tab, Everyday Rewards' pinned header balance)*

### Mobile — Task/Rewards Page

- Make mobile the composing surface: full task/reward authoring — assigning, setting a payout, setting recurrence — happens here. Tablet stays limited to claim / complete / reschedule-by-drag. *(O5 · Pillar 1)*
- Surface approval requests as actionable cards on the parent's phone the moment a kid marks something done — amount, requester, Approve/Reject. *(O3 · Pillar 4 · cf. Airwallex)*
- Trim the Family view to first name + colour/avatar by default; move full legal name and email behind a settings tap, off the always-visible list. *(P4 · audit finding 13)*

### Roadmap, not this scope

- **Reward graduation path** (rewards → streaks → shared accountability → plain visibility): don't design this now, but build the data model in Chapter 8's rewards recommendations to support it later without a rewrite. *(Pillar 6)*
- **"Send Gifts"** (point transfer between members): keep it and lean into it — it's the one mechanic neither Skylight nor Hearth ships, and it's the natural next step for Pillar 5 once the economy has an owner.
- **Polish items** (mixed icon language, colour-only identity in a few states, the date-ordering defect): real, but not strategic. Fix them, but keep them out of the pillar-level story when presenting — per the audit's own framing note.

---

*This document supersedes no source file — it's the connective layer between them. For screen-level evidence, reopen `orcaprototypeaudit.md`; for market context, `skylighthearthteardown.md`; for shipped precedent and screenshots, `orca-feature-landscape.md`.*
