# How to update the changelog

Use this whenever new work lands in either project repo, for example after each merged pull request or once a week. It takes about 10 minutes, and most of that is checking the AI's draft.

## 1. Get the new history

Note the last commit `changelog.md` covers. It's on the "Last updated" line, for example app `821d649` and kit `49ef2b5`. Then, in each repo, run:

```bash
git pull
```

```bash
git log --reverse --date=short --format='==%h %ad %s%n%b' 821d649..HEAD
```

```bash
git log --merges --reverse --date=short --format='%h %ad %s' 821d649..HEAD
```

Swap in the right commit for each repo (`821d649` for the app, `49ef2b5` for the kit). If the commands print nothing, there's nothing to add.

## 2. Ask the AI to draft the entries

Paste this into Claude (or another AI assistant), then paste the output of the commands below it:

> You're updating `changelog.md` for Bear With Me, a car-care kit (kit repo) and its Ask the Bear app (app repo). I'm pasting the current changelog, then new Git history for each repo since the last update.
>
> Draft a new section, or add to the "Unreleased" section, following the existing format exactly:
> - Group the work by when it was done (commit date), newest first. List each pull request's merge date with the section.
> - Use only these categories: **Added**, **Improved**, **Fixed**, **Known issues**.
> - Every entry must cite at least one commit hash (`abc1234`) or PR (`app#N` / `kit#N`). If you can't cite it, don't write it.
> - Write for a teammate, in plain words. Say what changed for the driver or the person maintaining the app, not how the code changed.
> - Use only what the commit messages say. Don't describe a change as tested, deployed or live unless the history says so.
> - A commit that only changes tests, tools or docs gets a short italic note saying so, for example *Test tool only.*
> - Put "Known issues" only where a commit message or the build record names one. Mark build-record items with *Source: kit build record, <date>*.
> - Don't list merge commits on their own. Use them only to get PR numbers and merge dates.
> - At the end, list anything ambiguous for me to check: a commit whose purpose isn't clear, a date that doesn't match its PR, or a fix with no sign it was tested.
>
> Finally, update the "Last updated" line with today's date and the newest commit hash for each repo.
>
> CURRENT CHANGELOG:
> [paste changelog.md]
>
> APP HISTORY:
> [paste the git log output from bear-with-me]
>
> KIT HISTORY:
> [paste the git log output from Founder-Documentary-Project-V2]

## 3. Check the draft yourself before saving

- [ ] Every entry has a commit hash or PR number, and the hash exists: `git show --stat <hash>`.
- [ ] Nothing says "fixed" or "works" unless a commit, a test or the build record backs it up.
- [ ] Nothing was invented: no features, numbers or test results that aren't in the history.
- [ ] Known issues from earlier sections that are now fixed are noted in the new section's **Fixed** list. Leave old sections as they were.
- [ ] Every item in the AI's "ambiguous" list is resolved or noted under *Notes on the evidence*.
- [ ] The "Last updated" line shows the new date and commit hashes.

Then commit:

```bash
git add changelog.md
```

```bash
git commit -m "Update changelog through <date>"
```

## Why it works this way

- **Citations on every line** mean anyone can check a claim in seconds, and the AI can't quietly make things up.
- **Commit dates, with merge dates noted**, because this project's pull requests sometimes merge a few days after the work.
- **The Known issues rule** keeps the list honest: issues come from what was found, not from guesses.
- **The checklist is required.** The AI writes the draft; a person signs off.
