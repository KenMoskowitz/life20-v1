# Life 2.0 (thelife20.com): notes for Claude

Read this first in every session. It holds what Laura has already decided, so she never has to repeat it.

## Who this is for

Laura Kelly's personal development brand, Life 2.0. She helps high-achieving business owners and leaders build a life as successful as their business. Positioning line: "Accomplishment got you here. Fulfillment is what's missing." Standard: "Founded in science, proven in the real world."

Her offer ladder:
1. Free: the assessment (`/assessment`), the Clarity Call (`/clarity`), the free live training (`/blueprint`).
2. Access Your Next Level (`/access-your-next-level`, `/join`): 6-week small group, 10 seats max, $1,500 in full or 2 × $850.
3. Private Advisory (`/private-advisory`): one to one.

Direction set Dec 2026: Laura wants to be known for helping people name a tangible goal, build the strategy and the belief to go after it, take real action, and get it. Group members set a 6-week goal and a 1-year goal before the program; the 6 weeks get them the first, and Private Advisory is the path to the second. The site does not say this yet. Rewriting pages toward it is planned, not done.

## How we work (always)

- **Testing branch first.** All changes go on the `laura` branch. Laura previews them at the Vercel preview for `laura` (needs a Vercel login).
- **Live only on her words.** Push to `main` (production) only when Laura explicitly says "push … live" for that change. Approval for one change does not cover the next.
- **Pushing live:** worktree from `origin/main`, `git checkout origin/laura -- <the changed files>`, then in `web/`: `npm ci`, `npm run build`, `npm test` (all must pass). Commit, push to `main`, then merge `main` back into `laura` and push. Check the commit's deploy status on GitHub afterwards.
- Server env vars are baked in at build time: after Laura changes a Vercel variable, the site needs a redeploy.
- One step at a time. When Laura must do something in a dashboard, give her a short prompt she can paste into her Claude Chrome extension.

## Security rules (non-negotiable)

- Never ask Laura to paste a key, token or password into chat. Keys go into Vercel by Laura herself, or through the secure credential form.
- Never print, log or echo a secret, including in error messages or alert emails.

## Laura's voice (all site copy, posts and emails)

- Warm and inclusive, like Michelle Obama. "We" language, not "you" pointing. No lecturing.
- Simple words, short sentences. A twelve-year-old could follow it.
- Ground claims in real research, delivered through story and feeling.
- End soft: encouragement or comfort, never a challenge.
- No fluffy lines (Dec 21, 2026): not "a life that feels as good as it looks" or "lives worth living". Say it plainly, e.g. "lives where achievement and fulfillment are both possible".
- No em dashes. No "not X, not Y, but Z". No AI tells (delve, crucial, pivotal, robust, seamless, landscape, tapestry, "Here's the thing", "Hope this helps").
- Ask Laura before using any personal or family story on the site.
- Approved positioning (Dec 21, 2026 speaker brief): "co-owner of eight home service companies doing over $170M through Clover Holdings" and "former Chief People Officer at Clover Growth Partners" (stepped out of the operating role April 2026). Never mention an ownership percentage. Older pages still say "the home service companies Josh and I are involved in" and "on track"; ask Laura before changing those.
- Approved for speaker copy (Dec 21, 2026): "asleep at the wheel", "Graduate of the Year", and the read-aloud introduction in the speaker kit. Speaking email: laura@thelife20.com. Fees: never state a fee; ask the organizer for their budget. Talks (Dec 22, 2026): Your Business Will Never Outgrow You; The Human at the Top; The Ordinary Tuesday Test; Leading From the Inside Out. All approved.
- Laura's Four A's, always in this order: Awareness, Alignment, Agency, Action.
- When she shares something personal that would make good site content, flag it.

## The 9 Variables (cite accurately, never approximate)

Purpose & Meaning (Ryff, 1989) · Relationships (Harvard Study of Adult Development; Holt-Lunstad) · Identity & Autonomy (Ryan & Deci, 2000; McAdams) · Growth & Challenge (Csikszentmihalyi; Dweck) · Physical Vitality (Schuch et al., 2016) · Financial Security (Mani et al., 2013; Killingsworth, Kahneman & Mellers, 2023) · Contribution (Erikson, 1950; Moll et al., 2006) · Presence & Aliveness (Killingsworth & Gilbert, 2010; Dietrich) · Character & Virtue (VanderWeele; Weziak-Bialowolska et al., 2022).

## Where things live in the code (`web/`)

- Webinar dates, title, Zoom webinar ID: `src/data/webinars.ts`
- Group start date, schedule, bonus deadline, enrollment close: `src/data/enrollment.ts` (shared by `/access-your-next-level` and `/join`, so update together)
- Testimonials and quotes: `src/data/testimonials.ts`, `src/data/quotes.ts`
- Hidden tools (noindex): `/wheel`, `/confidence`, `/subscribe`; list in `NOINDEX_PATHS` in `astro.config.mjs`
- Speaker page: `/speak` (draft, noindex, off the menu until Laura approves). Copy comes only from her approved brief; gaps stay marked LAURA TO SUPPLY. Inquiries post to `/api/speaking-inquiry` and email the team.
- Team alert emails: sent through Resend (`notifyTeam`)

## Connected services (env var names only, values live in Vercel)

- **Zoom** (webinar sign-up on our own form, personal join link in the calendar invite): `ZOOM_ACCOUNT_ID`, `ZOOM_CLIENT_ID`, `ZOOM_CLIENT_SECRET`. The webinar host's own address cannot register as an attendee.
- **Kit email list** (one list for everyone, tagged by source: webinar, wheel, confidence, newsletter, calendly, client, imported-2026-11): `KIT_API_KEY`. Code in `src/lib/kit.ts`; it never throws.
- **Calendly** (bookings join Kit via `/api/calendly-webhook`, verified with Calendly first): `CALENDLY_API_TOKEN`.
- **Sanity CMS**: `SANITY_TOKEN` (forms and a few page titles).
- **Analytics**: Vercel Web Analytics and the Meta Pixel.

## Related

Clover Growth Partners is Laura and Josh's other company. Its email list belongs to Clover: ask Josh before using it for Life 2.0.
