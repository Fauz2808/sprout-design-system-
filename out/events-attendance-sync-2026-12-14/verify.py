"""Check RSVP sync on the local Sprout prototype in a fresh Chrome profile.

Run with Python and Playwright. An optional argument sets the local site URL.
"""
from pathlib import Path
import sys

from playwright.sync_api import expect, sync_playwright

BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:41739").rstrip("/")
OUT = Path(__file__).parent


def verify(browser):
    context = browser.new_context(viewport={"width": 393, "height": 852}, is_mobile=True, has_touch=True)
    events, brief = context.new_page(), context.new_page()
    errors = []

    def console(message):
        if message.type == "error":
            errors.append(message.text)

    for page in (events, brief):
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.on("console", console)

    def visit(page, path):
        page.goto(BASE + path, wait_until="domcontentloaded")

    def capture(page, name):
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(450)
        page.screenshot(path=OUT / (name + ".png"))

    upcoming = brief.locator(".brief-upcoming [role=link] .brief-event-title")
    plans = events.locator(".ev-list .ev-card .ev-title")
    creek, bash, birthday = "Creek explorers walk", "Back to School Bash", "Leo’s 8th birthday party"
    visit(brief, "/#brief-events-title")
    visit(events, "/events/#theirs-chat")
    events.locator("[data-invite-detail]").tap()
    events.locator(".ev-chat-detail [data-in]").tap()
    expect(upcoming).to_contain_text([creek])
    events.reload(wait_until="domcontentloaded")
    expect(events.locator(".jc-log")).to_contain_text("You’re in")
    events.locator(".jc-screen #back").tap()
    events.locator("[data-cat=plans]").tap()
    expect(plans).to_have_text([creek])

    visit(events, "/events/#list")
    events.locator("[data-rsvp=leo]").tap()
    expect(upcoming).to_contain_text([creek, birthday])
    visit(events, "/events/#invite")
    events.locator("[data-go=bash]").tap()
    events.locator("[data-way=solo]").tap()
    events.locator("[data-cat=plans]").tap()
    expect(plans).to_have_text([creek, bash, birthday])
    expect(upcoming).to_have_count(3)
    expect(upcoming).to_contain_text([creek, bash, birthday])
    expect(events.locator("#toast.on")).to_have_count(0)
    capture(events, "my-plans")
    brief.reload(wait_until="domcontentloaded")
    expect(upcoming).to_contain_text([creek, bash, birthday])
    brief.evaluate("document.fonts.ready")
    brief.wait_for_timeout(500)
    brief.locator("#brief-events-title").evaluate("el => el.scrollIntoView({block: 'start', behavior: 'instant'})")
    capture(brief, "upcoming")

    visit(brief, "/?day=2026-08-01#brief-today")
    expect(brief.locator("[data-attendance] b")).to_have_text([creek, bash])
    expect(upcoming).to_have_count(1)
    expect(upcoming).to_contain_text([birthday])
    capture(brief, "saturday")
    upcoming.first.tap()
    brief.locator(".bsheet [data-cant=leo]").tap()
    expect(plans).to_have_text([creek, bash])
    visit(brief, "/#brief-events-title")
    events.locator(".ev-list [data-k=creek] .dnrow").tap()
    events.locator(".bsheet [data-quit]").tap()
    expect(upcoming).to_have_count(1)
    expect(upcoming).to_contain_text([bash])
    events.reload(wait_until="domcontentloaded")
    events.locator("[data-cat=plans]").tap()
    expect(plans).to_have_text([bash])
    assert not errors, errors
    print("PASS: RSVP, chronological order, reload, day-of events, removal and live tab sync.")


if __name__ == "__main__":
    with sync_playwright() as playwright:
        chrome = playwright.chromium.launch(channel="chrome", headless=True)
        try:
            verify(chrome)
        finally:
            chrome.close()

