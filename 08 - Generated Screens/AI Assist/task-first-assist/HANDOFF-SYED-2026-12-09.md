# Syed | Sitter web (sign-up, log in, profile, pay) + Playdate kid picker · 9 Dec 2026

Both are approved. Build from the live prototype: every screen below is the real page, so tap through it.
All links checked on 9 Dec: the live site matches the source, and the playdate flow and every sitter step load
with no console errors.

---

## 1. Sitter web: sign-up, log in, profile

Web only, at **sprout.app/sitter**. Sitters never download the app.

**See every step on one page:** https://sprout-assist-tasks.vercel.app/sitter-signup/
(Row 1 = a new sitter signs up on their own. Row 2 = a sitter a family already booked. "Run it start to finish"
runs the real flow from the first screen. The prototype log-in code is 482 913.)

### Flow A · New sitter signs up on their own

| # | Screen | What's on it | Open it |
|---|---|---|---|
| 1 | Babysit for Sprout families | Three benefits (booked by text, paid in Sprout or their apps, shared by parents). **Sign up with your number**, and "Already on Sprout? Log in" | [start](https://sprout-assist-tasks.vercel.app/sitter-profile/?flow=new&s=start&fresh=1) |
| 2 | Sign up with your number | Phone number, **Text me a code**, then the 6-digit code. No password. The number is the account | [sign up](https://sprout-assist-tasks.vercel.app/sitter-profile/?flow=new&s=login) |
| 3 | Make a sitter profile | Photo (required: parents want to see who's coming), first and last name, number (Change), Text me on iMessage / WhatsApp | [name](https://sprout-assist-tasks.vercel.app/sitter-profile/?flow=new&s=name) |
| 4 | Where do you sit? | Home ZIP ("Parents see the area, never your address"), drive distance 3 / 5 / 10 / 15 mi | [area](https://sprout-assist-tasks.vercel.app/sitter-profile/?flow=new&s=area) |
| 5 | What you offer | Rate $/hr, ages (Babies 0–1, Toddlers 1–3, Kids 4–8, Big kids 9+), CPR / First aid (optional), a few words (optional) | [offer](https://sprout-assist-tasks.vercel.app/sitter-profile/?flow=new&s=offer) |
| 6 | How do you want to get paid? | **Set up how you get paid** or Not now. Opens the pay setup (section 2) and comes back here | [pay](https://sprout-assist-tasks.vercel.app/sitter-profile/?flow=new&s=pay) |
| 7 | Your profile is live | Photo, name, area, drive distance, rate + ages, certifications, "New on Sprout" tag, intro. Edit profile / service area / what you offer. **How families find you** + Copy my profile link. **Payments** with Change. Log out | [profile](https://sprout-assist-tasks.vercel.app/sitter-profile/?flow=new&s=done&pay=demo) |

### Flow B · Sitter a family already booked (invited by Sprout's text)

The morning after a booking, Sprout texts the sitter a link to make a free profile. Same screens as Flow A minus
the sign-up and What you offer steps: first name, number and iMessage/WhatsApp come from the text thread, so they're
prefilled.

[Sprout's text](https://sprout-assist-tasks.vercel.app/sitter-profile/?s=thread&fresh=1) →
[Make a profile](https://sprout-assist-tasks.vercel.app/sitter-profile/?s=name) →
[Area](https://sprout-assist-tasks.vercel.app/sitter-profile/?s=area) →
[Get paid](https://sprout-assist-tasks.vercel.app/sitter-profile/?s=pay) →
[Profile](https://sprout-assist-tasks.vercel.app/sitter-profile/?s=done&pay=demo)

### Log in later

[Log in](https://sprout-assist-tasks.vercel.app/sitter-profile/?s=login): "Log in to Sprout", phone number, Text me a
code, code, then the profile. No password. Log out is at the bottom of the profile. The profile also says "Log in
anytime at sprout.app/sitter with your number".

### Rules

- **Phone number = the account.** One-time SMS code every log-in. No password anywhere.
- **Photo is required** before Next.
- **Families only see a sitter when someone shares them** (a parent they sat for, or a class parent). There is no
  public sitter directory and no search. Self sign-up does not change that.
- **"Copy my profile link"** = a real public URL per sitter, for the sitter to send to families they already sit for.
- **Edit** opens the same form, prefilled. Save updates, Cancel discards.
- "New on Sprout" shows on sitters who signed up on their own (Flow A), not on invited sitters.

---

## 2. Sitter pay setup (`/pay/`)

Used in two places, same screens: from the profile ("Set up how you get paid"), and from the **payout link** Sprout
texts a sitter right after a booking (`sprout.app/pay/<name>`), only if they haven't set up pay yet. Set up once per
sitter; no family asks again.

[Payout link a booked sitter gets](https://sprout-assist-tasks.vercel.app/pay/?n=Alex) ·
[From the profile](https://sprout-assist-tasks.vercel.app/pay/?from=profile&n=Maria&p=%28512%29+555-0163)

One decision per screen:

1. **The booking** (payout link only): "Tony Martin booked you", date and time, kids, place, about $X at $Y/hr.
   Then **Add your bank or card**, or "I'd rather use Venmo, Zelle or cash". From the profile there is no booking card.
2. **Stripe**: bank account (1–2 days, no fee) or debit card (usually minutes, small fee), chosen inside Stripe.
3. **Anything else families can use?** (optional, "Skip and finish"): Venmo, Zelle, Cash App, PayPal, Cash.
   If they skipped Sprout: "How can families pay you?" (at least one), plus "Add a bank or card after all".
4. **You're set**: where each payment goes, and a text when the parent pays.

How each app connects:

| App | How |
|---|---|
| PayPal | **Connect with PayPal**: sign in, approve (name and email, can pay you, can't take money out) |
| Venmo, Zelle | One tap: defaults to the sitter's number. Change to use another |
| Cash App | Sitter types their $cashtag |
| Cash | Nothing to set up |

On the profile, **Payments** lists Sprout (bank or card, last 4 only) and each app with its handle, plus Change.
Not set up: "Not set up yet. Families can't pay you in Sprout."

---

## 3. What the prototype fakes (real work in the build)

| Prototype | Real build |
|---|---|
| Log-in code is always 482 913 | SMS one-time code to the number |
| Profile and pay saved in this browser | Saved on the sitter's account, any device |
| Stripe step is a mock | Stripe Connect onboarding (Express) |
| PayPal sign-in is a mock | Log in with PayPal / Connect |
| Copy my profile link | Real public profile URL per sitter |
| `?fresh=1`, `?pay=demo`, `?s=` in links | Review helpers only, not app routes |

Source: [`app/sitter-profile.html`](app/sitter-profile.html), [`app/sitter-pay.html`](app/sitter-pay.html),
review page [`app/sitter-signup.html`](app/sitter-signup.html). Decisions: README, "22 Nov" sections.

---

## 4. Playdate: pick which of the other parent's kids

Tony, 8 Dec: the build's invite named every child that parent has ("Would Alex, Peter, Sarah or John like to play
with Cooper"). Now Tony picks the parent, then picks which of their kids. Tony saw it on 8 Dec: "That looks good. So
that's ready to be implemented." (Also sent to Mohit on 8 Dec.)

[Try it](https://sprout-assist-tasks.vercel.app/playdate/): Next → Next · Pick a parent → Priya Shah → Next · Priya's
kids → tap Zara → Message Priya.

Figma (Playdate Exploration, row 2):
[PD·03b Priya selected](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16951-59319) ·
[PD·03c Which of Priya's kids?](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16953-59319) ·
[PD·03d Priya confirmed, Leo and Zara](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16955-59319)

- On the parent picker, the button names the next step: **Next · Priya's kids**.
- New card **Which of Priya's kids?** with the same photo chips as "For" on the first card.
- The classmate is **preselected**, with a line saying why ("Leo is in Maya's class"). Tap to add or swap a sibling.
- Button: **Message Priya**. Nothing picked: disabled, reads **Pick at least one**.
- **Parent with one child:** skip this card, go straight to the message.
- Everything after uses only the picked kids: the invite, the playdate card title, her reply ("Leo and Zara are so
  excited"), "It's set", the calendar event. Checked 9 Dec: picking Leo + Zara ends on "Maya, Leo and Zara · 2–4 PM".
- Use the real children from the parent's family profile. Demo data: Priya (Leo, Zara), Aisha (Ava, Sami, Noor),
  Elena (Noah, Mila), Ana and Ben (Lily, Rose).

Source: `theirKidsCard()` in [`app/sitter-v3.js`](app/sitter-v3.js). Her side:
[both phones](https://sprout-assist-tasks.vercel.app/other-side/#playdate).

---

## Already handed to you (no change)

- 2 Dec: clover tab bar, plan endings + History, carpool places, sitters asked in order, remove a sitter, child grid.
- 4 Dec: babysitter request to both class chats, booking push to both parents.
- 7 Dec: carpool ride card with the route map (replaces the 4 Dec card).

With Mohit (he built the logic; check the screens match): Share a sitter with saved sitters first, and every
Text {name} opening the phone's Messages app (`HANDOFF-MOHIT-2026-12-07.md`). Live Activities v2 are Mohit's.
