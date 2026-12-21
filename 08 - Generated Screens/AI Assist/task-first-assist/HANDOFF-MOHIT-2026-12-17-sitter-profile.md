# Mohit | Sitter profile and pay setup: the dynamic part · 17 Dec 2026

**For the sitter web work you start on 21 Dec. Tony hasn't picked V1 or V2 for sitter pay yet**
([compare them](https://sprout-assist-tasks.vercel.app/pay-review/)). Only the payout step depends on that pick, so
you don't have to wait for it:

- **Build now (same in V1 and V2):** sections 1 to 4 and 7. That covers the texts T1 and T3, the phone-number
  account and log in, the profile pages and what each one saves, the sitter record, and the public profile.
- **Wait for Tony:** section 5 (the payout step), section 6 (what the parent sees about pay), and the V1/V2 wording
  of T2 and T4. Until then the pay step can stay as **Not now**, which the flow already allows.
- **Answer before building:** the 6 questions in section 8. Question 1 (which domain) affects every text.

When Tony picks, the other column is deleted and this note is final. All 19 prototype links were rechecked on
21 Dec and return 200.

Standup 16 Dec US: Syed built the static sitter web pages from `HANDOFF-SYED-2026-12-09.md` (sections 1 and 2).
You said the dynamic part is yours, at 1 to 2 hours a day outside TAC. This note covers that part: the texts, the
accounts, what each page saves, the data, and what parents see. For screens and copy, use Syed's note and the live
prototype. This note does not repeat them.

[All sign-up steps on one page](https://sprout-assist-tasks.vercel.app/sitter-signup/) · prototype log-in code
482 913.

---

## 1. Texts Sprout sends the sitter

All of them come from Sprout's number, in the group text the booking started (parent, sitter, Sprout). `{name}` is
the sitter's first name and `{day}` is the booking's weekday.

| # | When | Only if | Text |
|---|---|---|---|
| T1 | Parent taps **Book** | always | "Great, you're booked! {Sat, Aug 1}, {6:30–10 PM} for {Maya (7) and Jake (5)}. We're at {address}. {notes} See you then! Sprout, for {Tony}" (exists today) |
| T2 | Right after T1 | the sitter has no pay setup | **V1:** "{name}, how do you like to get paid? Venmo, Zelle, Cash App, PayPal or cash. Tell us once and {Tony} pays you that way after {day}: sprout.app/pay/{name}" · **V2:** "{name}, so {Tony} can pay you through Sprout after {day}, add where you'd like to get paid. Takes 2 minutes, and you only do it once: sprout.app/pay/{name}" |
| T3 | Morning after the booking | the sitter has no profile | "Hi {name}, it's Sprout. Want more bookings from {Lincoln} families? Make a free sitter profile in 2 minutes: joinsprout.co/s/{name}" |
| T4 | Parent pays or marks paid | always | **V1:** "{name}, {Tony} paid you ${88} on {Venmo} for {day}. Thank you! Sprout" · **V2:** "{name}, {Tony} just paid you ${88} for {day}. It'll be in your bank in 1–2 days. Thank you! Sprout" |

See them on the sitter's phone: [V1 T1+T2](https://sprout-assist-tasks.vercel.app/pay/?v=v1&s=thread&d=Sat%2C+Aug+1&t=6%3A45%E2%80%9310%3A15+PM&h=3.5) ·
[V1 T4](https://sprout-assist-tasks.vercel.app/pay/?v=v1&s=paid&d=Sat%2C+Aug+1&t=6%3A45%E2%80%9310%3A15+PM&h=3.5) ·
[V2 T1+T2](https://sprout-assist-tasks.vercel.app/pay/?s=thread&d=Sat%2C+Aug+1&t=6%3A45%E2%80%9310%3A15+PM&h=3.5) ·
[V2 T4](https://sprout-assist-tasks.vercel.app/pay/?s=paid&d=Sat%2C+Aug+1&t=6%3A45%E2%80%9310%3A15+PM&h=3.5) ·
[T3](https://sprout-assist-tasks.vercel.app/sitter-profile/?s=thread&fresh=1)

- **T2 and T3 go once per sitter, not once per family.** A second family booking the same sitter sends neither if
  the sitter already set up pay or made a profile.
- The link carries the booking (T2: date, time, kids, place, rate, hours) so the first pay screen can show it.
- Opening the T2 or T3 link signs the sitter in. They don't type a code, because the text reached their number. The
  prototype goes from the link straight to the form.

## 2. Accounts and log in

- **The phone number is the account.** Store it in E.164 format. One sitter account per number, however many
  families book them.
- **Log in** (`sprout.app/sitter`): phone number, then **Text me a code**, then a 6-digit code. No password
  anywhere. [Log in](https://sprout-assist-tasks.vercel.app/sitter-profile/?s=login)
- Errors (in the prototype): fewer than 10 digits says "Enter the number your sitter texts come to." A wrong code
  says "That code doesn't match. Check the text from Sprout."
- **Log out** is at the bottom of the profile.
- **An invited sitter and a self sign-up are the same account.** Match on the number. If someone booked by a
  family later signs up alone, they log in to the account they already have. Don't make a second one.

## 3. Pages, in order, and what each one saves

| Step | Flow A: signs up alone | Flow B: invited by T3 | Saves | Rules |
|---|---|---|---|---|
| Start | yes | no | nothing | |
| Sign up | number + code | no (signed in by the link) | `phone` | 10 digits, 6-digit code |
| Make a sitter profile | yes | yes, first name, number and app prefilled from the thread | `photo`, `first`, `last`, `channel` | Photo required ("Add a photo. Parents want to see who's coming."); first and last name required; iMessage or WhatsApp |
| Where do you sit? | yes | yes | `zip`, `miles` | 5-digit ZIP; 3, 5, 10 or 15 mi. Parents see the area name, never the address |
| What you offer | yes | no (can add it later from the profile) | `rate`, `ages`, `cert`, `intro` | Rate $5–200/hr ("Add your hourly rate."); at least one age group ("Pick at least one age group."); CPR and First aid optional; intro optional, 200 characters max |
| How do you want to get paid? | yes | yes | see section 5 | **Not now** skips it; the profile then shows "Not set up yet" |
| Your profile is live | yes | yes | nothing | Edit opens the same form, prefilled; Save updates, Cancel discards |

Open in [V1](https://sprout-assist-tasks.vercel.app/sitter-profile/?flow=new&s=start&fresh=1&v=v1) or
[V2](https://sprout-assist-tasks.vercel.app/sitter-profile/?flow=new&s=start&fresh=1). Invited flow:
[V1](https://sprout-assist-tasks.vercel.app/sitter-profile/?s=thread&fresh=1&v=v1) ·
[V2](https://sprout-assist-tasks.vercel.app/sitter-profile/?s=thread&fresh=1).

## 4. What's saved per sitter

| Field | Type | Notes |
|---|---|---|
| `phone` | E.164, unique | the account |
| `channel` | `imessage` \| `whatsapp` | how Sprout and the parents text them |
| `first`, `last` | text | |
| `photo` | image URL | required |
| `zip`, `miles` | 5 digits, 3/5/10/15 | the area name ("Circle C, Austin · 78739") is derived from the ZIP |
| `rate`, `ages[]`, `cert[]`, `intro` | number, list, list, text ≤200 | null until What you offer is filled; the profile hides those rows until then |
| `source` | `invited` \| `self` | `self` shows the "New on Sprout" tag and the How families find you card. `invited` shows "Sat for {N} {Lincoln} families" |
| `slug` | text, unique | public profile URL, `joinsprout.co/s/{slug}` |
| `payout` | object | section 5 |
| `families` | count, derived | from bookings, not typed |

The parent's saved sitter (Sat for you 4 times, Saved by Dana, notes) stays on the family's side, as it is now.
Link it to the sitter account by phone number.

## 5. Payout step: V1 vs V2

Same page (`/pay/`), opened from T2 (shows the booking first) or from the profile (no booking card, then back to
the profile).

| | V1: no money through Sprout | V2: through Sprout (Stripe) |
|---|---|---|
| First screen | "{name}, tell {Tony} how you like to get paid. You only do this once." Button **Choose how you get paid** | "Get paid through Sprout", **Add your bank or card**, or "I'd rather use Venmo, Zelle or cash" |
| Stripe | **none.** No Stripe account, no Connect onboarding | Stripe Connect Express onboarding. Bank (1–2 days, no fee) or debit card (usually minutes, small fee), chosen inside Stripe |
| Apps | Venmo, Zelle, Cash App, PayPal, Cash. **At least one** | Same list. Optional after Stripe ("Skip and finish"), at least one if they skipped Stripe |
| How each app connects | Venmo, Zelle: one tap, the sitter's number (Change to use another). Cash App: type the $cashtag (Finish waits until it's filled in). PayPal: Connect with PayPal. Cash: nothing | same |
| Saved `payout` | `{ apps:[{ k, handle }] }` | `{ way:'bank'\|'card'\|'none', stripe_account, last4, apps:[{ k, handle }] }` |
| Profile Payments section | each app and its handle, Change | "Sprout" + bank or card (last 4 only), then each app, Change |
| Not set up | "Not set up yet. Families don't know how to pay you." | "Not set up yet. Families can't pay you in Sprout." |
| Done page | "When {day} is done, {Tony} picks one of these and pays you there." | "When {day} is done, {Tony} pays you in Sprout. It goes to {Chase ••••6789} in 1–2 business days." |

Try it from the profile: [V1](https://sprout-assist-tasks.vercel.app/pay/?from=profile&n=Maria&p=%28512%29+555-0163&v=v1) ·
[V2](https://sprout-assist-tasks.vercel.app/pay/?from=profile&n=Maria&p=%28512%29+555-0163). From the T2 link:
[V1](https://sprout-assist-tasks.vercel.app/pay/?n=Alex&v=v1&d=Sat%2C+Aug+1&t=6%3A45%E2%80%9310%3A15+PM&h=3.5) ·
[V2](https://sprout-assist-tasks.vercel.app/pay/?n=Alex&d=Sat%2C+Aug+1&t=6%3A45%E2%80%9310%3A15+PM&h=3.5).

**If Tony picks V1, skip all Stripe work for now.** V1 is the V2 page minus the Stripe screen. The data is a
subset of V2's, so moving to V2 later only adds fields.

## 6. What the parent sees

When the sitter finishes pay setup, the parent gets a push and a note: "{name} added where to get paid ·
Takes {Venmo and Cash}". The booked card's payout line changes:

| State | V1 | V2 |
|---|---|---|
| Not set up | "{name} hasn't said how she likes to get paid. Pay her your usual way; Sprout only marks it paid." | "{name} hasn't added where to get paid yet. Sprout holds it and texts her; it lands once she does." |
| Set up | "Money goes straight to {name}. Sprout only marks it paid and tells her." | "Through Sprout: to {name}'s bank, in 1–2 days" (card: "usually within minutes") |
| Pay screen | "Pay {name} with" and the sitter's apps only. No card on file, no Pay button | **Pay {name} $X** with the card on file, then "Or pay {name} another way" |

Parent side, both versions: [V1](https://sprout-assist-tasks.vercel.app/pay-todo/?pay=v1) ·
[V1, not set up](https://sprout-assist-tasks.vercel.app/pay-todo/?pay=v1&setup=none) ·
[V2](https://sprout-assist-tasks.vercel.app/pay-todo/?pay=v2) ·
[V2, not set up](https://sprout-assist-tasks.vercel.app/pay-todo/?pay=v2&setup=none)

## 7. Public profile and who sees a sitter

- `joinsprout.co/s/{slug}` is a real public page per sitter. **Copy my profile link** on the profile copies it.
- **No directory and no search.** Families see a sitter only when a parent they sat for, or a class parent, shares
  them (Tony, 20 Nov). Signing up alone doesn't change that.
- Never show the sitter's address or ZIP on the public page, only the area name.

## 8. Open questions (answer before building)

1. **Two domains.** T2 and log in say `sprout.app/...`, but T3 and the public profile say `joinsprout.co/s/...`.
   Which one do we use?
2. **Link sign-in.** How long does the T2/T3 link sign the sitter in? Suggestion: one use, then normal log in by
   code. Your call.
3. **Changing the number.** The profile lets the sitter change their number, but the prototype doesn't check the
   new one. Since the number is the account, the new number should get a code first.
4. **Phone rules don't match.** Log in asks for 10 digits. Changing the number on the profile accepts 7–15. US
   only means 10.
5. **Rate.** If a sitter changes their rate on the profile, does that change the rate a family already saved for
   them? The prototype keeps the two apart.
6. **Deleting a profile.** The prototype has no way to do it. If the build needs it, Ahmad designs that screen
   first.

## 9. Changed in the prototype today (17 Dec)

- The profile now has a V1 mode (`?v=v1`). The start page, the pay step and the "Not set up" line say apps and
  cash, never "paid in Sprout". The profile and `/pay/` keep the mode as the sitter goes back and forth.
- `/pay/`: choosing Cash App without typing a $cashtag no longer finishes. The button reads "Add your $cashtag"
  until it's typed. Before, parents could see Cash App with nothing to pay to.

What the prototype fakes (the code, the Stripe and PayPal screens, browser storage) is listed in
`HANDOFF-SYED-2026-12-09.md` section 3. Source: `app/sitter-profile.html`, `app/sitter-pay.html`, and
`payoutLink` / `payoutFoot` in `app/sitter-v3.js`.
