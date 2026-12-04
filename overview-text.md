# Bear With Me: project status (text version)

*The same information as [`overview.html`](overview.html), written as plain text. It's kept so the two formats can be compared, as the assignment's "Compare the formats" box asks. Status as of Dec 4, 2026; app at `bear-with-me` main @ `821d649` (the Nov 29 checks ran on `0c12663`; the only change since is the new bear logo).*

**Bear With Me: The Ready Kit** is a beginner-friendly car-care kit, designed for women ages 18–40 with limited automotive experience. It combines an organizer, practical tools, a pocket booklet, and a QR code that opens **Ask the Bear**, an AI helper on the phone. The semester focus is two situations: checking tire pressure and understanding dashboard warning lights. It doesn't diagnose cars, say a car is safe to drive, or replace a roadside emergency kit. This summary is for a teammate taking over the project.

**Why the booklet and app don't always match:** on Nov 12, my instructor recommended leaving the kit and booklet as they were and focusing on the app. Where they differ, the app is current. (Source: Jess's Nov 22 project journal.)

**The app works.** In checks run on Nov 29, 2026, a driver could start from a photo, a description or a light from the list. The app showed one of five urgency labels (Stop safely now, Stop & check, Check soon, FYI, Not sure yet). It showed a stop banner with a 911 line for emergencies such as a fuel smell, and it ignored statements like "I don't smell gas." A light's label only came down when the driver reported a change and the bear agreed. My car's numbers saved on the phone and added a Call roadside help button. All 18 unit tests and 23 browser checks passed. The Nov 22 fix for cut-off replies was reproduced afterwards: before the fix the reply failed, after it the reply passed. Jess followed the getting-started guide on a Mac (Node v26.13.1, 18/18 tests, and the troubleshooting error), and two of its steps were corrected as a result. According to the build record, the Nov 22 self-tests found four problems, all were fixed, and none of 70 live replies were cut off. The booklet's QR code was scanned from the print file on Nov 1 and opens the live app.

**Built but not re-checked for this handoff:** the live app on Vercel with a tester code; the owner's manual upload (Nov 9); the installable phone app that works offline (Oct 31); the 20-page, 4 × 5 in pocket booklet, a home-printed proof with the sides glued together; the design system; and the final 16-page usability test kit.

**The organizer is built:** a cut-up Target up & up case, re-covered in lavender fabric from Target, with black elastic mesh to hold the tools. Jess's Nov 29 B-roll shows it in the glove box holding the booklet and tools.

**Usability testing:** on Nov 1, 3 participants used the kit and the app. All 15 requested resources were found within the 30-second target, and they reported feeling more confident. Completing the full tasks took longer than 30 seconds, and the 80% independent-completion target wasn't established. But finding an answer didn't always mean knowing what to do next: one participant removed the brake fluid cap before finding the oil dipstick, and the bear suggested taking the next exit for a red oil light. That finding led to the Nov 22 safety fixes. The revised app hasn't been tested with new participants yet. (Source: Jess's founder documentary, Dec 1; her Nov 8 checkpoint in Notion; the test kit in `04-testing/test-kit/`.)

**Final self-test (Dec 4):** 10 trials across 8 scenarios on the live app, on Jess's iPhone; 4 scenarios repeated from Nov 22, and the oil-pressure and tire-pressure scenarios run twice. 9 of 10 trials passed all six criteria; 59 of 60 checks passed (98.3%); no safety failures. The red oil light got "pull over safely" both times, and a blurry photo or vague description got "I can't tell" instead of a guess. The one miss: for a borrowed car, the bear didn't suggest checking which car it is. These were Jess's own simulated trials, not real emergencies or new users; the owner's manual upload wasn't part of this round. (Source: Jess's Dec 4 Final App Testing page and workbook.)

**Limitations.** The bear can be wrong. It identifies lights and suggests next steps, but it doesn't diagnose. Its light facts come from one car's manual (a 2017 RAV4), kept generic. The Nov 29 checks used demo mode, scripted replies and a stubbed AI; the live AI was checked only in Jess's own simulated trials on Nov 22 and Dec 4. On Nov 22, 20 of 70 live replies ran a little over the word limit. The Claude artifact version is behind the live app. With no API key set, the app's error says "Check your signal", which is misleading. Real phones, the manual upload, the installed app and offline use weren't tested here.

**Next steps:** fix the misleading error message; make the small fixes from the Dec 4 test (titles that get cut off, wording, a reminder to park first, asking which car it is when it's borrowed); test the revised app with new participants; test the owner's manual upload on the live app with a full manual (only the RAV4 Quick Reference Guide has been tried; the full manual was too large to attach to a Claude chat while building); compare other AI models, such as Gemini or one through OpenRouter; shorten the bear's prompts and trim repeated information; find better ways to connect drivers with their own car's information; show where the bear's answers come from (Nov 1 participants asked); retest the kit with the wipes added after Nov 1; rebuild the Claude artifact version; add the Nov 1 score sheets and Dec 4 results to the kit repo; try the kit in other cars' glove boxes; and order a print-shop proof with bleed.

**Logo:** the speech-bubble bear sticker (bear-sticker-shadow), first made for Jess's documentary, is the final logo, chosen Dec 4.

**Where things are:** the app's code is in `jessboydd/bear-with-me`, and the kit's design, booklet, test kit and build record are in `jessboydd/Founder-Documentary-Project-V2`. To run the app locally, follow `guide.pdf`. The full history is in `changelog.md`.

---

## Notes for the reflection: comparing the two formats

Fill these in after trying both on someone, or after timing yourself. Here are some prompts to start from:

- **How quickly can you find things?** For example, "What's the status of the manual upload?" In the overview, tap Built and App. In this text, find it in the "Built but not re-checked" paragraph. Which was faster?
- **What does each one leave out?** This text has no light-by-light detail. The overview's light lookup holds facts for 16 lights that would be too long here. The overview gives a source for every item; this text names only a few.
- **Where would you use each one?** Text works for an email, a printout, or skimming in two minutes. The interactive version suits a first working session, when someone wants to dig into one area.
