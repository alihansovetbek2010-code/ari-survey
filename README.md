# ARI FTC engineering survey

A branching survey, in English and Russian, that finds each FTC team's most pressing technical problem in the BioBuzz season. It is run by the Asian Research Institute (ARI), a student-led initiative from SANA Robotics (FTC #24697).

Live site: https://alihansovetbek2010-code.github.io/ari-survey/

## How it works

- `index.html` holds the whole survey in one file. Each answer decides the next question: robot part, then stage or system, then the specific problem, then the context questions.
- `google-sheets-script.gs` is a Google Apps Script that appends each response as a row in a Google Sheet.

## Connect the Google Sheet

1. Create a Google Sheet, then open Extensions > Apps Script.
2. Replace the code there with `google-sheets-script.gs` and save.
3. Click Deploy > New deployment > Web app. Set "Execute as" to Me and "Who has access" to Anyone, then deploy and allow access.
4. Paste the web app URL into `const ENDPOINT = '';` in `index.html`.

If `ENDPOINT` is empty, the survey runs in preview mode and sends nothing.
