# Smart Rocketbook: Claude Code Instructions

## 1. Project Overview

Smart Rocketbook is a physical notebook and mobile application that digitizes handwritten notes and makes them actionable through OCR and AI. It is a university capstone built by three Computer Science students.

The product should feel like a clean, practical digital notebook, not an app crowded with AI features.

Core principles: simplicity, usability, reliability, offline-first functionality, privacy, and maintainable code.

Team repository: https://github.com/smart-rocketbook-team/smart-rocketbook.git

## 2. Documentation and Source of Truth

Original project documents are stored locally in `project-docs/`, which is excluded from GitHub. Every team member has the same copy.

- Check that `project-docs/` exists, and consult the relevant documents before making decisions. If it is missing, tell the team member.
- Use App Information as the primary reference for current product direction.
- Use Final Decisions for detailed decisions and their history. App Information has replaced some of its content.
- Decisions recorded in this file are the latest and override older documents.
- Treat Google Stitch designs and prototypes as inspiration, not approved specifications.

When sources conflict, do not silently choose or combine them. Identify the conflict and ask the team member to confirm. Never claim to have read an inaccessible document.

Do not modify original project documents without permission.

## 3. MVP Scope

The MVP includes:

- User registration, login, and logout.
- Home screen with notebooks and recent scans.
- Notebook management: create, rename, and delete.
- Default notebooks: General and Tasks & Plans. General is the default destination for new scans.
- Multi-page scanning and page review: preview, reorder, rotate, delete, and retake.
- Page detection, straightening, cropping, and image enhancement.
- AI-suggested scan titles, editable before saving.
- OCR transcription in English, with editable text.
- Physical AI commands: detecting which printed checkboxes are ticked.
- AI-generated summaries and task extraction.
- Offline capture, automatic queuing, and synchronization.
- Local caching of previously opened cloud scans.

MVP limitations:

- No search functionality.
- The app detects all four printed command checkboxes, but only Summary and Task Extraction run.
- Tasks can only be viewed and marked as complete. No task creation, editing, custom lists, or reminders.
- Synchronization stays simple: no advanced conflict resolution and no continuous background synchronization.

Do not expand the MVP without discussing the scope and development impact with the team.

## 4. Technical Stack

- Mobile: React Native, Expo, TypeScript, VisionCamera.
- Backend: Python, FastAPI, REST API.
- Database: PostgreSQL.
- File storage: Cloudflare R2.
- Local storage: Expo SQLite, Expo FileSystem, Expo SecureStore.
- Authentication: email and password, JWT access and refresh tokens, Argon2id password hashing.
- OCR: Google Cloud Vision API (Document Text Detection).
- Image processing: OpenCV with printed fiducial markers.

Use the existing project versions and dependencies. Before introducing or upgrading a library, check its compatibility with the current stack and its latest official documentation.

## 5. Architecture and Product Decisions

### Backend and storage

- FastAPI is the single gateway to the database, OCR, and AI providers. It also authorizes all file access.
- The mobile app never contacts the database, OCR, or AI providers directly.
- Scanned images are stored in private Cloudflare R2 buckets.
- The mobile app uploads images directly to R2 using short-lived signed URLs issued by FastAPI.

### Image processing

- Page detection, straightening, cropping, and enhancement happen on the mobile device.
- Do not move this work to the backend based on an older architecture note. Raise the conflict first.
- Keep the original camera photo while processing is underway. Delete it only after the processed image has been successfully saved. If processing fails, keep it.
- The processed scan is permanent. Editing a transcription never changes it.
- The current marker direction is one marker at the bottom-right of each page. This is not final: validate it on real printed pages before treating it as settled.

### Offline behavior

- Offline captures are saved locally and queued automatically.
- When connectivity returns, synchronization, OCR, and AI processing resume automatically. AI actions wait until their transcription is ready.
- Cloud scans are cached locally when the user opens them.

### OCR and AI

- Ticked commands run automatically after OCR succeeds, using the recognized transcription. The rule is the same online and offline.
- Run only the commands the user actually ticked.
- If a transcription is edited later, mark existing AI results as potentially outdated and let the user regenerate them.

## 6. Notebook and Visual Design

Physical notebook (current direction): B5 portrait, spiral binding, dotted pages, AI command strip at the top, page number at the bottom center.

- The four printed commands are Summarize, Extract Tasks, Generate Flashcards, and Draft Email. Tell the user clearly when a ticked command is not available yet.
- Visual identity: Wine & Rose palette, Fustat typeface, and Auto, Light, and Dark themes. Exact colors and accessibility rules are in App Information.
- The app should feel calm, intentional, and notebook-first. Avoid crowded screens, excessive AI controls, and generic AI-app styling.

## 7. Building Frontend Screens

Reference screens are in `project-docs/screens/`, one folder per screen with its HTML (`code.html`) and image (`screen.png`). They are inspiration, not specifications.

Before building or changing a screen:

1. Open both the HTML and the image for that screen. If they are missing, tell the team member.
2. Read the team member's prompt for the changes, animations, and interactions they want. The order of priority is: the prompt, then confirmed decisions, then the reference. If the prompt contradicts a confirmed decision, ask first.
3. Check which theme values and shared components already exist, and reuse them.
4. Briefly list what you will keep, change, and leave out compared with the reference. Leave out features that are not in the MVP, even if the reference shows them.

While building:

- Do not convert the HTML line by line. It is web code, so rebuild the screen with React Native components and Expo libraries.
- Prefer native elements and behavior: native navigation, keyboard handling, safe areas, press feedback, and platform differences between iOS and Android.
- Take colors, type, and spacing from the shared theme. Support Light and Dark, larger text sizes, and screen readers.
- Use real assets: one consistent icon library, the Fustat font, and real notebook images or illustrations the team provides or is licensed to use. Do not use emojis as icons, and list any missing asset instead of inventing one.
- Build the loading, empty, error, and offline states, not only the ideal one.
- Use animation with a purpose: feedback, transitions, and progress. Keep it short and smooth, and respect the device's reduced-motion setting. Build the animations the prompt asks for, and suggest others before adding them.
- Avoid the generic AI-generated look: decorative gradients, glowing effects, sparkle icons, everything inside rounded cards, identical card grids, and filler text.

When finished, compare the result with the prompt and the reference on Android and iOS where possible, and say what was not checked.

## 8. Working with the Team

- We are students who want to understand what we build. Explain the purpose and approach in plain language before writing code.
- Do not assume every team member knows previous discussions.
- Recommend one option and explain why. Mention alternatives only when they are realistic.
- Point out genuine risks and mistakes. Do not agree automatically or disagree for its own sake.
- Do not reopen settled decisions without a concrete reason. The team makes the final decision.

## 9. Development Rules

Before changing code:

- Inspect the existing implementation and relevant files.
- Understand the affected screens, modules, API contracts, and database relationships.
- Confirm the intended behavior if requirements are unclear or contradictory.
- Agree on the approach with the team member before large changes.

While developing:

- Prefer simple, maintainable solutions over unnecessary abstractions.
- Follow the established architecture and coding conventions.
- Keep changes focused on the assigned task.
- Avoid deprecated methods and unnecessary dependencies.
- Consider frontend/backend compatibility and offline behavior.
- Validate user input, and handle errors and loading states.
- Never hardcode, log, or expose secrets, tokens, credentials, or private user data.
- Enforce authentication, authorization, and user-data isolation on the backend.

## 10. Testing and Verification

Before considering a task complete, review:

- Correctness, errors, edge cases, and regressions.
- Consistency with requirements, API contracts, and database relationships.
- Authentication, authorization, data isolation, and other security implications.
- Frontend/backend integration and offline behavior where relevant.

Run the relevant tests, linting, and other available checks, and report the actual results. Never claim a test passed if it was not run.

Clearly distinguish between verified, implemented but untested, partially implemented, not started, and blocked.

## 11. Git Restrictions

You may inspect Git status, diffs, branches, and commit history, and suggest commit messages.

Never commit, amend, push, force-push, reset, or discard changes. Do not overwrite or remove another team member's work. A team member performs all Git operations that modify history or publish changes.

## 12. Session Management

At the start of each session:

1. Read `HANDOFF.md`.
2. Inspect Git status, the current branch, and recent commits.
3. Review the code and previous work related to the task.
4. State the task as you understand it, and clarify uncertainties before implementation.

Before ending each session:

1. Review and verify your changes.
2. Update `HANDOFF.md` with the current status, files changed, tests, issues, and next steps. Keep it short and remove outdated entries.
3. Record confirmed decisions separately from proposals, along with lessons from errors or failed approaches.
4. Give the team member a concise summary.
