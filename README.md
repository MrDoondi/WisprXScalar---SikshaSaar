# SikshaSaar

SikshaSaar is a voice-first class log for one science teacher. After class, the teacher speaks or types one note. The app proposes one card for each student who was named. The teacher checks those cards and saves them. Nothing is saved until that approval.

On a student’s own page, **HPC suggestions** shows words that are actually in the saved notes. A word is marked **Good**, **Developing**, or **Needs more support**. Opening the card jumps to the sentence that contains it. The suggestion stays on the profile for as long as that note is saved. The app does not choose Beginner, Proficient, or Advanced.

The roster is a fictional Class 9-B, Science, taught by Nandita Sen. There are 30 students. Do not type real student names.

## Run it

Install [Docker Desktop](https://www.docker.com/products/docker-desktop/) and start it. From this folder:

```powershell
docker compose up --build
```

Open http://localhost:3000. No `.env` file and no API key are required. `GET /api/health` returns `{ "ok": true, "service": "sikshasaar" }`.

Stop the app with Ctrl+C.

## A two-minute look

1. Open **Students**.
2. Open **Aisha Qureshi**. Under her name, open **HPC suggestions**. **knowledgeable** is marked Good and opens her 8 September note.
3. Open **Chirag Malhotra**, then **HPC suggestions**. **unsure** and **needed help** are marked Needs more support, from his 12 June note.
4. Open **Bhavya Rao**. **improving** is marked Developing.

The home page takes a new note. Tap the microphone, or choose **Use sample text**, then **See the draft**. The microphone uses the browser’s speech recognition in Indian English (`en-IN`). A focused note box also accepts typing, including text dictated by Wispr Flow on the desktop. This repository does not call the Wispr API.

**Use sample text** fills in:

> Today in 9B science we did water filtration. Diya Nair explained how the filter worked. Aarav was good.

That sample makes two cards. Diya Nair’s card is clear. Aarav’s card is flagged: Aarav Sharma and Aarav Patel share that first name, and “good” is too vague. **Save** stays off while any card is flagged. Remove Aarav’s card, or name one Aarav and replace “good.” The remaining cards then save together.

On a phone, **Students** and **Class log** are the bottom buttons. On a wide screen they are in the top bar. The bell counts students who still have no saved observation.

The class log opens one day at a time. Older days are still there: open the month to reach them. The bell counts who has no observation in the last 15 days. A student’s profile keeps every saved note, including notes that are months old.

## Words the suggestions recognise

A card appears only when the saved note contains one of these, as a whole word:

- **Good:** knowledgeable, confident, expressive, thorough, precise, curious, independent
- **Developing:** developing, improving, practising, attempting, partly
- **Needs more support:** unsure, hesitant, needed help, confused, unfinished

A note with none of these words has no suggestion. The button is still on the profile, and that page says nothing is suggested.

## What the teacher has to approve

The draft will not save a line that is still flagged. The flags are an unknown name, a name that is only close, an ambiguous name, an unclear “he” or “she” after two students, vague wording, or harsh wording. The app does not rewrite a harsh line into a polite one. The teacher edits it.

A sentence that names two students stays one card. The teacher can see the class moment, the kind of interaction, and each student’s line before saving. Interactions are discussion, debate, roleplay, lab, dramatic presentation, or unspecified.

## What is stored

| What | Where |
| --- | --- |
| The 30 students, rolls 1–30 | `src/lib/register/class.ts` |
| Seeded class notes | `src/lib/db/class-week.json` |
| Notes saved while the app runs | `data/records.json` when you use Node, or the Docker volume when you use Compose |

Git ignores `data/`, `.env`, and database files. The seeded notes are fictional and are part of the repository so a reviewer can open the suggestions without saving anything first.

## Local run without Docker

Use Node.js 22 or newer.

```powershell
npm install
npm run dev
```

The dev server is http://localhost:3000. `npm run build` and then `npm start` runs the production server on the same port. `npm run test:notes` checks the note rules, including the suggestion list.

## Optional keys

`.env.example` contains empty `WISPR_API_KEY` and `MODEL_API_KEY` values. Leave them empty. This build does not read those names and does not call Wispr or a model. Copy `.env.example` to `.env` only on a machine you control. Never commit a real key.

## Privacy

Every student and guardian name in this repository is fictional. Notes typed while the app is running can contain whatever the teacher writes, so those files stay out of git. The app does not log note text or student names.

## Not in this build

These are later steps. They are not wired up, and setting a key today does not turn them on.

- Wispr transcription for a recording, used only when `WISPR_API_KEY` is set. With no key, the browser transcript remains.
- Optional model help for the same draft the rules already produce, including Hinglish that keeps the teacher’s meaning. With no `MODEL_API_KEY`, the rules engine remains the whole path.
- A teacher sign-in, a real school roster, and a retention rule before any live school uses it.
- The official HPC levels stay the teacher’s choice. The app would still not assign them.
