# Reflection notes (a rough outline, for Jess)

Raw material for `reflection.md`, which you write in your own words: **200–300 words**. The headings follow the assignment's reflection prompt. The budgets add up to about 270 words.

## 1. Who is the next person, and what do they need? (~40 words)
- A **teammate taking over** the project. Not a driver: someone who has to run, check and keep improving the app and kit.
- They need to get the app running without help, know what's proven and what isn't, and know what to do first.
- *Your angle:* why a teammate, and not a first-time driver? For example, the booklet already serves drivers.

## 2. Which tools did you try and use, and how useful were they? (~50 words)
- **Used:** Claude Code (built and checked everything); Playwright (real screenshots and the app being operated, 23/23 checks); Git/GitHub (a changelog from real history); Canva (video, **your experience**); possibly ElevenLabs.
- **Investigated:** HyperFrames (connected, but the compose tool is disabled from Claude Code), Diagram Design (good diagrams, but the infographic needed the app's real symbols), Paper Reel (macOS only, and off-brand).
- *Your angle:* which surprised you? Which would you skip next time?

## 3. Text vs. visual/interactive versions of the same information (~60 words)
Compare `overview-text.md` with `overview.html`. Try finding these three things in each and notice which is faster:
- the status of the owner's manual upload;
- what the ABS light means in the app;
- what's still unknown.
- *Likely points:* the text is quicker to skim top to bottom and prints well. The interactive one is faster for one specific question (filters, tapping a light) and shows things text can't (real symbols, the real app to tap through in demo mode). But it hides detail behind taps.
- **Omissions:** the text has no light-by-light facts; the interactive one only shows sources after you tap.
- **Best context:** text for an email or a printout; interactive for a first working session.
- *Also worth a line:* your feedback that v1 was "just a bunch of words" led to v2.

## 4. What assets did you reuse? (~30 words)
- The same 9 screenshots were used in the guide, test report, overview and infographic.
- The app's own dashboard symbols and urgency shapes appear in all three visuals.
- The booklet's QR code is in the infographic.
- The same test results are in the test report, overview tiles and infographic.
- Your Drive B-roll goes into the video.

## 5. What did you correct by hand, and what's still unverified? (~60 words)
**Corrected, mostly from your own run of the guide:**
- The Node.js site had changed (no obvious LTS option), so real screenshots were added.
- "cd: too many arguments" led to the "one command per line" step.
- The troubleshooting error only appeared once the conditions were spelled out.
- The designs didn't match the brand, so they were redone in the booklet's style.
- Your signature stays off the public repo.

**AI mistakes caught:**
- The overview claimed a video existed.
- A troubleshooting row was wrong ("Not found").
- The infographic said "16 lights" where the booklet says 15 + 1.

**Still unverified:**
- the live AI's answer quality;
- how new people would use the revised app (the Dec 4 test was a self-test);
- real driving situations, and the owner's manual upload;
- the misleading "Check your signal" error is still open.

## 6. Which workflow will you keep using, and why? (~30 words)
Pick one:
- **Following your own guide as a stranger would.** It found problems that every automated check missed.
- **A changelog built from Git with a citation on each line.** Fast, and it can be checked.
- **Agent-run screenshots and tests.** Real evidence, repeatable on demand.

---

*Tip: a short, concrete moment works well in 300 words. For example: "The guide passed every automated check, then broke at Step 3 the first time I followed it."*
