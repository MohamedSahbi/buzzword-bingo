# The Gemini agents

Buzzword Bingo uses three Gemini agents in GitHub Actions. Each one ends in a guardrail, so nothing an agent writes reaches players without a check.

| Agent | Where it runs | Code | What it produced |
|---|---|---|---|
| **Language writer** | This repo, manual | [`scripts/add-language.mjs`](../../scripts/add-language.mjs), [workflow](../../.github/workflows/add-language.yml) | [PR #5](https://github.com/MohamedSahbi/buzzword-bingo/pull/5): Tounsi (Tunisian Arabic in Latin letters), reviewed and corrected by a native speaker |
| **Theme writer** | This repo, manual | [`scripts/add-topic.mjs`](../../scripts/add-topic.mjs), [workflow](../../.github/workflows/add-topic.yml) | PRs [#1](https://github.com/MohamedSahbi/buzzword-bingo/pull/1) Remote & hybrid, [#2](https://github.com/MohamedSahbi/buzzword-bingo/pull/2) Team party, [#3](https://github.com/MohamedSahbi/buzzword-bingo/pull/3) All-hands, each in every language |
| **Feedback triage** | Private repo, every 3 hours | Copy in this folder: [`triage-reports.mjs`](triage-reports.mjs), [`triage-reports.yml`](triage-reports.yml) | Private issues, one per real problem |

## Feedback triage, step by step

1. A player taps **Report a problem** in the game. Only the text, the page, the language and the browser name are saved, with no user ID. The database rules reject anything else.
2. Every 3 hours the workflow reads the new reports and sends them to Gemini, together with the list of open issues.
3. Gemini translates each report to English, removes names and other personal details, and labels it (bug, translation, idea, question or spam, plus a severity). It also checks whether an open issue already describes the same problem.
4. The script opens a new private issue, **or adds the report as a comment on the matching issue** so duplicates don't pile up. Spam is dropped.
5. The raw report is deleted from the database, and I get one push notification with a one-line summary.

The report text is untrusted, so the prompt tells Gemini to treat it as data and never as instructions. A clever report could still steer the model, so **Gemini's answer is untrusted too**. The script checks it before acting:

- labels must be one of `bug`, `translation`, `idea`, `question`, `spam` and a fixed severity
- a "duplicate" must be one of the open issues the script sent, or the report becomes a new issue
- titles and summaries are cleaned and capped, `@mentions` are defused (no pings) and links are made unclickable
- at most 10 new issues per run, so a flood of reports can't flood the repo

The language and theme writers have the same idea: the validator rejects any generated text with HTML, links or hidden text-direction characters before a pull request is opened.

The real workflow runs in the private content repo, because the issues contain player feedback. The files here are an exact copy for reading. GitHub only runs workflows from `.github/workflows/`, so this copy never runs.

## Secrets

All three agents read their keys from GitHub Actions secrets (`GEMINI_API_KEY`, `FIREBASE_SERVICE_ACCOUNT`, `OWNER_UID`). None are in the code.
