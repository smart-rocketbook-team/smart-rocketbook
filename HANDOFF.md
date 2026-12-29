# Smart Rocketbook: Development Handoff

This file records the current state of development, so that any team member or Claude Code session can continue without repeating work or mistakes.

- `CLAUDE.md` holds the permanent rules: scope, stack, architecture, and confirmed decisions. Do not repeat them here.
- This file holds what changes: progress, active work, problems, and next steps.
- The code is the source of truth for what is implemented. Check it before trusting an older entry.

## 1. Current Status

- **Repository:** https://github.com/smart-rocketbook-team/smart-rocketbook.git
- **Last updated:** 2026-12-29
- **Updated by:** Person 1
- **Branch and latest commit:** `feature/scan-screen`, not merged into `main` yet
- **Current phase:** Development has started with the camera scanning flow.

| Feature or area | Status | Notes |
| :-- | :-- | :-- |
| Product direction, scope, and architecture | Agreed | See `CLAUDE.md` |
| Database schema | Not started | Designed on Sunday of Week 1 |
| Offline caching | In design | Behavior agreed. Storage limits and cleanup still open |
| Page marker | Needs validation | One bottom-right marker, ArUco 4x4 ID 49, 20 mm. Not final |
| Mobile application | Partially implemented | Navigation, theme, and the Scan screen with its permission flow. See section 8 |
| Backend | Not started | |

Use only these statuses for features: Not started, In design, Partially implemented, Implemented but untested, Verified, Blocked.

### Screens

Add a row when work on a screen starts. Record what the team changed from the reference, so that later screens stay consistent.

| Screen | Status | Reference folder | Agreed changes, animations, and interactions | Still missing |
| :-- | :-- | :-- | :-- | :-- |
| Scan | Partially implemented | `project-docs/screens/camera_scan/` | Dark in both themes. Slides up from the bottom. Left out: notebook name, "Page aligned" and "Checked on page" messages, circular opening animation | Live camera and torch (Person 2). Shutter, captured pages, and Review (Person 3) |

## 2. Active Work

Each team member edits only their own block. This avoids Git merge conflicts.

### [Team member 1]

- **Task:**
- **Done so far:**
- **Remaining:**
- **Files involved:**
- **Depends on or blocked by:**

### [Team member 2]

- **Task:**
- **Done so far:**
- **Remaining:**
- **Files involved:**
- **Depends on or blocked by:**

### [Team member 3]

- **Task:**
- **Done so far:**
- **Remaining:**
- **Files involved:**
- **Depends on or blocked by:**

## 3. Next Steps

1. Design the database schema from App Information and the decisions in `CLAUDE.md`, and review it as a team.
2. Define how offline caching works in practice, including storage limits and cleanup.
3. Test the single bottom-right marker on printed pages with real phones.

## 4. Open Questions

Remove a question once it is answered, and record the answer in section 5.

- Regenerating a task list replaces the old result. What happens to tasks the user already marked as complete?
- Is one bottom-right marker reliable enough? Early tests on simulated photos suggest it needs the page edges as well, and struggles on a near-white desk.
- What will the final marker look like?
- Which generative AI model will we use? App Information names Cloudflare AI as the provider, but the model is not final.

## 5. Decisions Made During Development

Record only decisions made after 2026-12-26. Earlier ones are in `CLAUDE.md`. Never record a recommendation as Confirmed without team approval. If a confirmed decision changes a permanent rule, ask the team to update `CLAUDE.md` too.

| Date | Decision | Status | Reason and impact |
| :-- | :-- | :-- | :-- |
| 2026-12-29 | Route files stay in `app/`, screens live in `features/`, and full-screen pages open above `app/(tabs)/` | Confirmed by Person 1 | Scan needs the full screen without the tab bar |
| 2026-12-29 | Only the mobile app is supported, not the web version | Confirmed by Person 1 | VisionCamera does not run on web. Tell the team |

## 6. Known Bugs

Remove a bug only after the fix is verified. If it taught something useful, add it to section 7.

| Bug | Steps to reproduce | Expected and actual behavior | Relevant files | Priority |
| :-- | :-- | :-- | :-- | :-- |
| Web version shows an error, even on Home | Run `npm run web` | Expected Home. VisionCamera has no web support, and Expo Router loads every route at startup | `mobile/src/features/scanning/screens/scan-screen.tsx` | None. Web is not supported |

## 7. Lessons Learned

Record failed approaches, version conflicts, and wrong assumptions that someone could repeat. Skip typos and temporary errors.

Copy this template for each lesson:

> **[Short title]** (Resolved, Workaround, or Unresolved)
> - **Problem and cause:**
> - **What was tried:**
> - **What worked:**
> - **Avoid:**

> **The development build does not run on the emulator** (Unresolved)
> - **Problem and cause:** The app crashes at launch with `couldn't find DSO to load: libreactnative.so`. The existing debug APK contains only `arm64-v8a` code, and the emulator is `x86_64`.
> - **What was tried:** Installing it with `--abi arm64-v8a`. It still crashed.
> - **What worked:** Nothing yet. Test on a physical phone, or build for `x86_64`.
> - **Avoid:** Treating this crash as a bug in the app code.

> **TypeScript rejects a new route such as `"/scan"`** (Resolved)
> - **Problem and cause:** Expo generates the list of routes locally, and Git ignores it.
> - **What was tried:** Running the type check again.
> - **What worked:** `npx expo customize tsconfig.json` in `mobile/`. Starting the dev server should also refresh it.
> - **Avoid:** Casting the route to silence the error.

## 8. Session History

Add the newest session at the top, in a few lines. Keep the last 10 sessions here. Git history keeps the older ones.

### December 29, 2026 — Tuesday Camera Setup — Person 1

**Responsibility:** Home entry point, Scan screen, camera permission flow, and the navigation they need. The live camera (Person 2) and capture and review (Person 3) are not done.

**Completed (code written, phone test pending)**

- Temporary "Scan pages" button on Home that opens `/scan`.
- Scan screen: header with a close button, 3:4 preview frame, and an empty area for the capture controls.
- Permission flow with VisionCamera's `useCameraPermission`.
- Home and Explore routes moved into a `(tabs)` group, so Scan opens full screen above the tab bar. The `/` and `/explore` addresses did not change.
- Fustat now loads at startup. Before this, the app showed the system font.
- Explore is a short placeholder instead of the Expo tutorial.

**Files** (in `mobile/src/`)

- Created: `app/scan.tsx`, `app/(tabs)/_layout.tsx`, `app/(tabs)/index.tsx`, `app/(tabs)/explore.tsx`, `features/home/screens/home-screen.tsx`, `features/explore/screens/explore-screen.tsx`, `features/scanning/screens/scan-screen.tsx`, `features/scanning/components/camera-permission-notice.tsx`, `features/scanning/components/camera-preview.tsx` (placeholder).
- Modified: `app/_layout.tsx`. Removed: `app/index.tsx`, `app/explore.tsx`.
- Files in `app/` only point to a route. Screens live in `features/`.

**Permission behavior**

| State | What the user sees |
| :-- | :-- |
| Never asked | The system dialog opens by itself, once per installation (saved in `expo-sqlite/kv-store`) |
| Refused, can ask again | Explanation and "Allow camera" |
| Permanently refused | Steps and "Open settings". The status is read again when the app returns to the foreground |
| Restricted by the device | Explanation only |
| Granted | `<CameraPreview />` |

The dialog opens by itself only once because a second refusal on Android is permanent. The close button works in every state.

**For Person 2**

- Complete `features/scanning/components/camera-preview.tsx`. Keep the file name, the `CameraPreview` export, and the `isActive` prop. Do not create a second camera component.
- The Scan screen sets the size, border, and rounded corners, so the camera should fill its parent. It is rendered only after permission is granted.
- `isActive` is false when another screen covers Scan. It does not cover the app going to the background, so check how VisionCamera handles that.
- The 48-point space at the right of the Scan header (`headerSide`) is free for the torch button.

**For Person 3**

- The shutter goes in the `controls` area of `scan-screen.tsx`, which is shown only with permission.
- Agree with Person 2 on how `CameraPreview` exposes capture (a ref or an optional prop). This is not decided yet.

**Verification**

- Type check and lint pass.
- An independent agent reviewed the UI and code. Valid findings were fixed, except the web error in section 6.
- Seen on the Android emulator, in Expo Go with a temporary stand-in for VisionCamera and before the review fixes: Home with the Scan button, Fustat, the system dialog opening by itself, and the explanation after a refusal.
- Not tested yet: the real VisionCamera permission hook, second refusal, Open settings and returning from it, granted state, closing Scan, Explore, dark mode, large text, screen readers, and iOS.

**Remaining**

- Test on a physical Android phone. Check that the app starts normally and that no white strip shows at the bottom of Scan (seen once on the emulator; a fix is in but not confirmed).
- `components/ui/collapsible.tsx`, the React logo, and the tutorial image are no longer used. The team can delete them.

### [Date], [Team member]

- **Completed:**
- **Tests and results:**
- **Problems or findings:**
- **Next step:**
