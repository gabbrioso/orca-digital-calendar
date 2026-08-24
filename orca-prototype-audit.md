# Orca Prototype Audit — mapped to the Skylight/Hearth teardown

**Scope:** ~20 screens covering mobile (Task, Create/Edit Task, Task Detail, Family, Rewards) and tablet (Calendar dashboard, Task page, Family/Leaderboard/Rewards). Static screens only — no interaction, no onboarding, no idle/screensaver state.

**Caveat to hold:** two distinct visual systems appear in the tablet set (a blue/grey utilitarian build and a pastel/emoji build with points). I'm treating the pastel/points build as current and the other as prior. Confirm before presenting.

---

## The five to lead with

1. **There is no home screen — the month grid is doing that job.** On a wall device, a month view is close to zero information: most cells are empty, today's cell is empty, and the two things a family actually needs at 7am (who's doing what today, what's left) sit behind a tap in the "Today" overlay. This is the single biggest opening for the concept.
2. **The rewards economy doesn't hold together.** The Rewards page scoped to Sheila (0 pts) shows affordability of "28/10" with Redeem enabled — that's another member's balance. After a redemption, one card updates and the rest stay stale, and the deduction doesn't match the item cost. Whatever the visual fix, the model underneath needs defining first.
3. **Tasks are events wearing a checkbox.** Create Event and Create Task are the same form, field for field. Chores carry mandatory start *and* end times ("Wash the Dishes 8:00–8:30 PM"). This imports Skylight's most-complained-about friction directly.
4. **Mobile and tablet are different products with different data.** Points exist on tablet and are entirely absent from the mobile Task page. Nav diverges (mobile: Calendar/Task/Family/Photos/Settings; tablet: Home/Calendar/Task/Family/Meals/Settings/Screensaver). The rewards loop — the thing meant to drive engagement — is invisible on the phone.
5. **Nobody knows who's tapping.** The shared screen has no identity gate, no approval step, and no parental lock. Anyone can tick anyone's chore and bank points that convert to pocket money.

---

## Full audit → teardown placement

| # | Finding | Sev | Where it goes in the teardown |
|---|---|---|---|
| 1 | Month grid is the default/home view; "Today" is a dismissible overlay, not persistent | High | §5.2 *Design the idle state first* — becomes the concrete "here's what it costs you" example |
| 2 | Weather emoji repeated on all 30 cells; event chips small; most cells empty | High | §4 *Rigid layouts* row — reframe as density/glanceability, not customisation |
| 3 | Task = event: identical creation forms, mandatory start/end times | High | §4 *Editing on the device is clumsy* — direct evidence Orca inherited the Skylight friction |
| 4 | Rewards affordability shows the wrong member's balance; stale cards after redemption; deduction ≠ cost | High | §5.5 *Rewards need a verification and expiry model* — upgrade that bullet to "define the economy" |
| 5 | No identity on the shared screen; no approval; no parental lock | High | §5.3 *Identity without login* — currently your sharpest unclaimed differentiator |
| 6 | Points/rewards absent from mobile Task page entirely | High | §5.1 *Appliance vs editor* — proof the two viewports were treated as one product, badly |
| 7 | Nav differs across platforms (Photos vs Home/Meals/Screensaver) | Med | §5.1, same slot — IA divergence |
| 8 | Leaderboard ranks parents against children; new member enters last at 0 pts | Med | §5.4 *mental load* + the fairness caution — adults competing with a 5-year-old for chocolate is a positioning problem, not a UI one |
| 9 | Rewards catalogue is fixed and generic (candy → bicycle); no parent authoring, no history, no expiry | Med | §4 *Rewards don't age* row |
| 10 | Task columns are one-per-member; overflow already visible at 5 members | Med | New row under §4 — scaling/edge cases |
| 11 | Completion = checkbox → green tick. No celebration, no streak, no undo | Med | §3 *Hearth strengths* — this is precisely where Hearth wins the child |
| 12 | "Private" toggle on tasks, "Public" in detail — undefined on a shared wall device | Med | §5.3 — identity and visibility are the same problem |
| 13 | Family view displays full legal names and email addresses | Med | §5.3 — PII on a kitchen wall |
| 14 | Mixed icon languages: emoji, line icons, 3D app tiles | Low | Visual system note — not a teardown row, but a slide in your own concept |
| 15 | Colour is the sole carrier of member identity; red/green pairings with green tick states | Low | Accessibility note |
| 16 | Day view renders two unlabelled columns; purpose unclear | Low | Appendix / defects |
| 17 | **Month grid dates are out of order in week 1 — Wed shows 4, Thu shows 3.** Present in every month view across both builds and on mobile | Low | Appendix / defects — see framing note below |
| 18 | Meal plan appears in the Today panel *and* as a separate Meals nav item; relationship undefined | Low | Appendix |

---

## What's genuinely good — say this first

- **Member colour system is strong and consistently applied** across chips, event cards, task cards and profiles. It's the backbone of a no-login identity model — build on it rather than replacing it.
- **Per-member task columns on tablet** are the right instinct for a shared screen: parallel, not nested, no drilling.
- **Add-member-without-email** is a real insight. Young kids don't have email; Skylight and Hearth both make you think about it. Keep it.
- **"Send Gifts"** — transferring points between members — is a mechanic neither competitor has. Undercooked here, but it's the seed of something: siblings covering each other, parents topping up, chores traded rather than assigned.
- Persistent time/date/wifi in the tablet header is correct for an always-on appliance.

---

## Framing note for the presentation

Audits of a client's own prototype are high-risk in an assessment. Two rules:

- **Lead with the four things worth keeping** (above), then present problems as opportunities you'd take on, not defects you caught. "The colour system already carries identity — I'd extend it to answer *who is tapping*" lands very differently from "there's no auth."
- **Keep the defects in an appendix slide, or leave them out.** The date-ordering bug is real and systemic, but pointing at a typo-level error reads as petty in the room and as thorough on paper. Put it at the end, mention it in one line, move on.

The structural argument does the work: *they built a calendar with tasks attached; the category is moving toward a household operating system.* Every finding above ladders into that.
