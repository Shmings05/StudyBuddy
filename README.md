# StudyBuddy

StudyBuddy is a homework helper for K–12 students. It asks about a student’s grade and learning style, then gives short hints and explanations instead of encouraging students to copy answers.

## Demo

1. Start the local server:

   ```bash
   set -a; . ./.env; set +a; ./.tools/node/bin/node server/index.js
   ```

2. Open [http://localhost:3000](http://localhost:3000).
3. Use a nickname for the demo sign-in.
4. Complete the survey.
5. Ask a homework question, then ask a follow-up question.
6. Try **New**, switching conversations, **Reset chat**, and **Settings**.

## Safety and privacy

- StudyBuddy gives hints and steps before a final answer.
- Students are reminded to check important answers with a teacher.
- The AI key stays on the server and is never sent to the page.
- `.env` is ignored by Git and must never be uploaded.
- Profile and conversation data are saved in browser localStorage for this demo. They stay on that computer and are not a real account system.
- The app does not ask for passwords, addresses, or other unnecessary private information.

## Online setup

Vercel serves the page and runs `api/ask.js` for AI requests. Add `KEYGEN_URL` and `KEYGEN_TOKEN` as Vercel environment variables for the environments you use. Do not upload `.env`.

## Current MVP

- Homework questions with real AI help
- Personalized grade and learning-style profile
- Examples, hints, and study-tip prompts
- Follow-up chat with separate conversations
- Browser-only saving
- Friendly error messages and server-side key protection
