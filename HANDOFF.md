# Smart Rocketbook: Development Handoff

This file records the current state of development, so that any team member or Claude Code session can continue without repeating work or mistakes.

- `CLAUDE.md` holds the permanent rules: scope, stack, architecture, and confirmed decisions. Do not repeat them here.
- This file holds what changes: progress, active work, problems, and next steps.
- The code is the source of truth for what is implemented. Check it before trusting an older entry.

## 1. Current Status

- **Repository:** https://github.com/smart-rocketbook-team/smart-rocketbook.git
- **Last updated:** 2027-01-01
- **Updated by:** Person 1
- **Branch and latest commit:** The combined camera setup (Persons 1, 2, and 3) was reviewed on `feature/scan-screen` at `84930a8`. Not merged into `main` yet
- **Current phase:** Development has started with the camera scanning flow.

| Feature or area | Status | Notes |
| :-- | :-- | :-- |
| Product direction, scope, and architecture | Agreed | See `CLAUDE.md` |
| Database schema | Not started | Designed on Sunday of Week 1 |
| Offline caching | In design | Behavior agreed. Storage limits and cleanup still open |
| Page marker | Needs validation | One bottom-right marker, ArUco 4x4 ID 49, 20 mm. Not final |
| Mobile application | Partially implemented | Navigation, theme, and the Scan screen with its permission flow, live camera, shutter, and single-photo review. Camera setup reviewed and tested on the emulator and a Samsung phone. Two fixes remain (section 6). See section 8 |
| Backend | Not started | |

Use only these statuses for features: Not started, In design, Partially implemented, Implemented but untested, Verified, Blocked.

### Screens

Add a row when work on a screen starts. Record what the team changed from the reference, so that later screens stay consistent.

| Screen | Status | Reference folder | Agreed changes, animations, and interactions | Still missing |
| :-- | :-- | :-- | :-- | :-- |
| Scan | Partially implemented | `project-docs/screens/camera_scan/` | Dark in both themes. Slides up from the bottom. Shutter as in the reference (rose ring, wine center) with a 240 ms white flash on tap, skipped with reduced motion. One photo is reviewed inside Scan, with Retake and Continue. Left out: notebook name, "Page aligned" and "Checked on page" messages, circular opening animation, page stack and counter, Review button | Fixes for the icon size and the leftover photo (section 6). Phone tests of the light, tap-to-focus, and the sharpness of a real page. Several pages per scan |
| Review (several pages) | Not started | `project-docs/screens/scan_review/` | Today only the photo, Retake, and Continue are used, inside Scan | Rotate, Reorder, Delete, page thumbnails, title, notebook, Save |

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

- **Task:** Photo capture, captured-photo review, Retake, Continue, and temporary JPEG cleanup.
- **Done so far:** All implemented on `feature/photo-capture`. Type check and lint only. See section 8, December 31.
- **Remaining:** Test on the emulator and the Pixel 6. Person 1 and Person 2 review the changes to their files.
- **Files involved:** `mobile/src/features/scanning/` (services, hooks, components, screens).
- **Depends on or blocked by:** The Android emulator is not set up on Person 3's laptop (no `adb`, no emulator profile).

## 3. Next Steps

1. Design the database schema from App Information and the decisions in `CLAUDE.md`, and review it as a team.
2. Define how offline caching works in practice, including storage limits and cleanup.
3. Test the single bottom-right marker on printed pages with real phones.
4. Investigate and fix the close and light icon size at the maximum Android font size (section 6).
5. Investigate the cleanup of temporary photos after an interrupted capture (section 6).
6. Verify both fixes after implementation, on the emulator and the Samsung phone.
7. Decide what closing the photo review with X should do (section 4).
8. Finish the camera checks that were not run (section 8, January 1, "Not tested").

## 4. Open Questions

Remove a question once it is answered, and record the answer in section 5.

- Regenerating a task list replaces the old result. What happens to tasks the user already marked as complete?
- Is one bottom-right marker reliable enough? Early tests on simulated photos suggest it needs the page edges as well, and struggles on a near-white desk.
- What will the final marker look like?
- Which generative AI model will we use? App Information names Cloudflare AI as the provider, but the model is not final.
- Should closing the photo review with X ask for confirmation? Today it deletes the temporary photo without asking. This needs a product decision, because captured pages should not be discarded silently (Final Decisions, "Safe Exit from a Scanning Session").

## 5. Decisions Made During Development

Record only decisions made after 2026-12-26. Earlier ones are in `CLAUDE.md`. Never record a recommendation as Confirmed without team approval. If a confirmed decision changes a permanent rule, ask the team to update `CLAUDE.md` too.

| Date | Decision | Status | Reason and impact |
| :-- | :-- | :-- | :-- |
| 2026-12-29 | Route files stay in `app/`, screens live in `features/`, and full-screen pages open above `app/(tabs)/` | Confirmed by Person 1 | Scan needs the full screen without the tab bar |
| 2026-12-29 | Only the mobile app is supported, not the web version | Confirmed by Person 1 | VisionCamera does not run on web. Tell the team |
| 2027-01-01 | Photos are taken with the camera `CameraPreview` already runs: the capture code passes `photoOutput` to it, and `CameraPreview` reports `onReadyChange` | Proposed by Person 2, implemented by Person 3. Person 2 to review | One camera only. The shutter is enabled only while the live picture shows |
| 2027-01-01 | One photo is reviewed inside Scan, not on a separate screen. Retake keeps the previous photo until a new one is saved. Continue goes to Home | Confirmed by Person 3 | No navigation change for now. The `scan_review` screen comes with multi-page scanning |
| 2027-01-01 | Temporary photos live in `cache/scan-capture/` and are deleted when Scan opens and closes | Confirmed by Person 3 | Nothing piles up. Later processing must take the photo out of this folder before Scan closes |

## 6. Known Bugs

Remove a bug only after the fix is verified. If it taught something useful, add it to section 7.

| Bug | Steps to reproduce | Expected and actual behavior | Relevant files | Priority |
| :-- | :-- | :-- | :-- | :-- |
| Web version shows an error, even on Home | Run `npm run web` | Expected Home. VisionCamera has no web support, and Expo Router loads every route at startup | `mobile/src/features/scanning/screens/scan-screen.tsx` | None. Web is not supported |
| Close icon is wrong at large font sizes | Set the Android font size to the maximum (200% on the emulator) and open Scan | Expected a full X. The icon is cut off. Confirmed on the emulator and the Samsung phone. `expo-symbols` draws the icon as text that grows with the font size, inside a fixed 20-point box. The light icon is built the same way, so it is probably affected, but this was not seen | `mobile/src/features/scanning/screens/scan-screen.tsx`, `mobile/src/features/scanning/components/torch-button.tsx` | Medium |
| A photo stays in the cache after an interrupted capture | Tap the shutter and leave the app at once | Expected no leftover file. On the emulator, a `VisionCamera_*.jpg` stayed in `cache/` and reopening Scan did not remove it, because the cleanup covers only `cache/scan-capture/`. Inconclusive on the Samsung phone: the capture was too fast to interrupt | `mobile/src/features/scanning/services/temporary-photo.ts` | Low |

## 7. Lessons Learned

Record failed approaches, version conflicts, and wrong assumptions that someone could repeat. Skip typos and temporary errors.

Copy this template for each lesson:

> **[Short title]** (Resolved, Workaround, or Unresolved)
> - **Problem and cause:**
> - **What was tried:**
> - **What worked:**
> - **Avoid:**

> **The development build does not run on the emulator** (Resolved)
> - **Problem and cause:** The app crashed at launch with `couldn't find DSO to load: libreactnative.so`. That debug APK contained only `arm64-v8a` code, and the emulator is `x86_64`.
> - **What was tried:** Installing it with `--abi arm64-v8a`. It still crashed.
> - **What worked:** Building for the emulator itself with `npx expo run:android --device` and choosing the emulator. The APK then contains `x86_64` code.
> - **Avoid:** Installing an APK that was built for a phone on the emulator.

> **A light problem looks like a broken camera** (Resolved)
> - **Problem and cause:** VisionCamera's `torchMode` prop reports its failures through the same `onError` as real camera failures.
> - **What worked:** Calling `controller.setTorchMode()` and handling its error separately.
> - **Avoid:** Using the `torchMode` prop together with an `onError` that replaces the preview with an error message.

> **Android does not fully stop the camera in the background** (Resolved)
> - **Problem and cause:** Read in the VisionCamera 5.2.5 source: while `isActive` stays true, going to the background only pauses the session.
> - **What worked:** Setting `isActive` to false from `AppState`. `CameraPreview` does this itself.

> **The lint rejects `sharedValue.value = ...`** (Resolved)
> - **Problem and cause:** The React Compiler rule `react-hooks/immutability` treats a Reanimated shared value as a value React must not change.
> - **What worked:** Reanimated 4's `sharedValue.set(...)` and `sharedValue.get()`.
> - **Avoid:** Turning the rule off for that line.

> **TypeScript rejects a new route such as `"/scan"`** (Resolved)
> - **Problem and cause:** Expo generates the list of routes locally, and Git ignores it.
> - **What was tried:** Running the type check again.
> - **What worked:** `npx expo customize tsconfig.json` in `mobile/`. Starting the dev server should also refresh it.
> - **Avoid:** Casting the route to silence the error.

## 8. Session History

Add the newest session at the top, in a few lines. Keep the last 10 sessions here. Git history keeps the older ones.

### January 1, 2027 — Camera Setup Review and Testing — Person 1

**Result:** Working, with two fixes remaining (section 6). No source code was changed.

**Implementation review**

- Person 2's `CameraPreview` and Person 3's capture and review are integrated in the same branch.
- The preview and the photos share one camera through `photoOutput`, and this works correctly.
- Permissions, preview, capture, Retake, and Continue work.
- Type check and lint pass.

**Android emulator** (`Pixel_6` profile, Android 14, `x86_64`, development build)

| Scenario | Result |
| :-- | :-- |
| First request, allow, first refusal, permanent refusal, Open settings and return | Passed |
| Back camera, loading state, live preview | Passed |
| Camera blocked at start or while running, then "Try again" | Passed |
| Capture, second capture replacing the first, 8 fast taps giving one photo | Passed |
| Continue: returns to Home, photo deleted, camera off | Passed |
| Leaving with X or Back, returning, background, screen lock | Passed. The camera stops and starts again |
| Closing Scan during a capture | Passed. The late photo is deleted |
| 360 x 640 screen | Passed |
| Retake | Works, but the shutter moved up 56 points and "Back to previous photo" took its place, so a tap on the old position restored the old photo |
| Close icon at 200% font size | Failed. The icon is cut off |
| Leaving the app during a capture | Failed. The error message is correct, but a photo stayed in the cache |
| Camera closing speed | Slow: 1.5 to 6 seconds after tapping X |
| Shutter delay after Retake | Inconclusive. It sometimes looked disabled after the picture returned, and one early tap was ignored |
| Opening Scan with the `mobile://scan` link | Worked once the app had loaded. A navigation error appeared around an app launch and a screen size change |

**Samsung phone** (physical device, tested by hand)

| Scenario | Result |
| :-- | :-- |
| Shutter position after Retake | Passed. No movement |
| Camera preview stability | Passed |
| New capture after Retake | Passed |
| Previous photo does not reappear unexpectedly | Passed |
| Close icon at the maximum font size | Failed. The icon is drawn incorrectly |
| Temporary photo cleanup after an interruption | Inconclusive. The capture was too fast to interrupt by hand |
| Camera closing speed | Passed. Fast |
| Shutter response | Passed. No ignored taps or delays |
| Scan navigation after an app restart and repeated navigation | Passed |

**Conclusions**

- The shutter movement after Retake is an emulator observation, not a confirmed bug on a physical device.
- Based on the Samsung tests, closing speed, shutter response, and navigation need no confirmed fixes.

**Not tested:** the light, tap-to-focus, a device without a back camera, the restricted permission state (Android never reports it), screen readers, reduced motion, iOS, and the sharpness of a real notebook page.

### December 31, 2026 — Camera Setup — Person 3

Written on 2027-01-01.

**Responsibility:** Shutter and capture, review of the captured photo, Retake, Continue, and temporary JPEG cleanup. Notebooks, processing, OCR, and permanent storage are not part of this task.

**Completed (implemented but untested on a device)**

- Shutter in the Scan controls. It is disabled until the live picture shows, and stays disabled while the camera starts, fails, or is paused.
- One capture at a time: a spinner shows in the shutter and extra taps are ignored.
- A short white flash on tap, skipped with reduced motion.
- The photo appears in the Scan frame with Retake and Continue. The camera is paused meanwhile, not removed.
- Capture errors show a message. After Retake, "Back to previous photo" brings the last photo back.

**Files** (in `mobile/src/features/scanning/`)

- Created: `services/temporary-photo.ts`, `hooks/use-photo-capture.ts`, `components/shutter-button.tsx`, `components/captured-photo-review.tsx`.
- Modified: `components/camera-preview.tsx` (Person 2's file: two optional props only) and `screens/scan-screen.tsx` (Person 1's file: the controls area, the photo over the frame, and the flash).
- No package or native configuration changes.

**Capture interface**

| Part | Detail |
| :-- | :-- |
| Photo output | `usePhotoCapture()` calls VisionCamera's `usePhotoOutput({ containerFormat: 'jpeg' })`. The target is VisionCamera's default 4:3 resolution, with balanced quality |
| `CameraPreview` `photoOutput` (optional) | Passed to `<Camera outputs>`, so photos and the preview share one camera |
| `CameraPreview` `onReadyChange` (optional) | True only while the live picture shows. False while starting, paused, stopped, in the background, or after a failure |
| Capture | `photoOutput.capturePhotoToFile({ flashMode: 'off' }, {})`. It returns a plain path, which is turned into a `file://` URI |
| Result | A `file://` URI string for the JPEG in our folder |
| Errors | Logged, and the screen shows "The photo could not be taken". The previous photo is never lost |

**Temporary JPEG files**

- VisionCamera writes the JPEG to its own folder. `saveTemporaryPhoto` moves it to `cache/scan-capture/capture-<time>.jpg`, with the new Expo FileSystem 58 `File`, `Directory`, and `Paths` API.
- The folder is emptied when Scan opens, which clears leftovers after a crash, and when Scan closes, including after Continue.
- Retake keeps the old photo. It is deleted only when a new photo is saved, or when Scan closes.
- A failed move deletes the camera's copy. A failed delete is only logged, because the folder is emptied again later.
- A photo that finishes after Scan has closed is deleted at once.

**Retake and Continue**

- Retake shows the live camera again. If the new capture fails, the old photo is kept and "Back to previous photo" shows it.
- Continue goes to Home with `router.dismissTo('/')`. Nothing is saved. Later processing must take over the photo before Scan closes, or it will be deleted.
- If the photo cannot be displayed, the frame says so and Continue is disabled.

**For Person 1**

- Please review `scan-screen.tsx`. The permission flow, header, torch, and layout did not change. Only the `controls` area and the inside of the frame did.

**For Person 2**

- Please review the two props in `camera-preview.tsx`. `torchProps` is now called `cameraProps`, because it carries the capture props too. Nothing else changed.

**Emulator**

- Not set up on Person 3's laptop. The Android SDK has no `platform-tools`, so no `adb`. There is no emulator profile, the API 37 system image folder is empty, and there is no `mobile/android` folder yet.
- To set up: in Android Studio, install Platform-Tools, then create the same profile as Person 2 (`Medium_Phone`, API 37, `x86_64`, back camera `webcam0`). Then in `mobile/`: `npx expo run:android --device`, and choose the emulator.

**Verification**

- Lint passes for `features/scanning`.
- The type check shows only two old errors about CSS type declarations (`animated-icon.web.tsx`, `theme.ts`). `mobile/expo-env.d.ts` is missing on this laptop. It is generated locally and ignored by Git. Starting the dev server should create it.
- Checked in the library source: `dismissTo` behavior, reduced motion skipping the flash, and VisionCamera comparing outputs by content.
- **Not tested on any device or emulator:** shutter, review, Retake cleanup, a new photo after Retake, Continue, repeated taps, capture errors, screen readers, large text, and iOS.

**Still to test (emulator first, then the Pixel 6)**

1. The shutter is disabled while "Starting camera" shows, and enabled once the picture shows.
2. A tap shows the flash and spinner, then the photo appears the right way up.
3. Several fast taps produce one photo only.
4. Retake shows the camera, and a new photo replaces the old one. Check `cache/scan-capture/` with `adb shell run-as com.smartrocketbook.app ls cache/scan-capture`: only one file.
5. "Back to previous photo" after Retake.
6. Continue returns to Home, and the folder is empty.
7. Closing Scan with X and with Back empties the folder.
8. Capture error: hard to cause on purpose. Try sending the app to the background during a capture.
9. Pixel 6 only: photo orientation and sharpness of a real notebook page, capture time, and the flash and torch together.

### December 31, 2026 — Camera Setup — Person 2

**Responsibility:** Live camera preview, its lifecycle, tap-to-focus, and the light. Taking photos and Review (Person 3) are not done.

**Completed (tested on the Android emulator only)**

- Live back camera in the Scan frame, with starting, failed, no back camera, and paused messages.
- The camera stops when Scan is not in view or the app is in the background, and starts again on return.
- Tap-to-focus with a short ring, and a light button in the header.

**Files** (in `mobile/src/features/scanning/`)

- Created: `hooks/use-is-app-in-background.ts`, `hooks/use-back-camera.ts`, `components/torch-button.tsx`.
- Modified: `components/camera-preview.tsx` (was a placeholder), `screens/scan-screen.tsx` (Person 1's file: light button and light state only).
- No package or native configuration changes.

**`CameraPreview` props**

| Prop | Meaning |
| :-- | :-- |
| `isActive` | Whether the camera should run. The background is handled inside the component |
| `isTorchOn` (optional) | Whether the light should be on |
| `onTorchAvailableChange` (optional) | True only while the camera runs and the phone has a light |
| `onTorchError` (optional) | The light could not be switched |

**Behavior**

- After a failure, "Try again" starts a new camera session. Leaving and returning does the same.
- Focus uses VisionCamera's `focusTo`. Phones that support neither focus nor exposure points ignore taps.
- The light button is hidden when there is no light. The light goes off with the camera and stays off on return.
- `implementationMode="compatible"` is needed so that Android respects the rounded corners of the frame.

**For Person 1**

- Please review the small change in `scan-screen.tsx`. The permission flow, navigation, and layout did not change.
- On Home, the status bar icons are white on the light background and almost invisible.

**For Person 3 (proposal, not agreed yet)**

- Create VisionCamera's output with `usePhotoOutput()` in the capture code, and pass it to `CameraPreview` as an optional `photoOutput?: CameraPhotoOutput` prop, which `<Camera>` receives in `outputs`. Preview and photos then share one camera.
- This prop does not exist yet. Agree on it, on the photo result type, and on error handling first. Do not add a second `<Camera>`.

**Emulator**

- `Medium_Phone` profile, API 37, `x86_64`, 2 GB RAM, front and back camera set to `webcam0` (the laptop webcam).
- In `mobile/`: `npx expo run:android --device` to build, then `npx expo start` and `a` on later days.
- This camera supports autofocus with one focus point, and has no light.
- Its picture has black bars at the top and bottom. They appear to come from the emulated webcam. Check on a phone.
- The developer menu's gear covers the light button's place in development builds.

**Verification**

- Type check and lint pass.
- Passed on the emulator: start, stop on leaving, stop in the background, return, three quick open and close cycles, tap position sent to the camera, camera blocked while running, "Try again", and recovery after leaving and returning.
- Not tested: the light, the "No back camera found" and "Camera paused" messages, the latest wording of the error message on screen, screen readers, large text, and iOS.
- Not compared with `project-docs/screens/camera_scan/`, because `project-docs` was missing on this laptop.

**Remaining: test on the Pixel 6**

- Light on and off, and off after leaving Scan or the app.
- Real autofocus on a notebook page, preview proportions and sharpness, and start time.
- Another app or a call taking the camera.

### December 29, 2026 — Tuesday Camera Setup — Person 1

**Responsibility:** Home entry point, Scan screen, camera permission flow, and the navigation they need. The live camera (Person 2) and capture and review (Person 3) are not done.

**Completed (tested on a Galaxy A15, Android 16)**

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
- Seen on a Galaxy A15 (Android 16) with the existing development build and the real VisionCamera: the app starts, Fustat loads, and Scan shows the preview area when the camera is allowed, with no white strip at the bottom.
- Reported as passed by Person 1 after testing on the same phone: closing Scan with X and with Back, Explore, dark mode, first and second refusal, no automatic dialog after a restart, Open settings, and returning from Settings.
- Not tested: iOS, large text sizes, screen readers, short screens, and opening Scan from a link.

**Remaining**

- `components/ui/collapsible.tsx`, the React logo, and the tutorial image are no longer used. The team can delete them.

### [Date], [Team member]

- **Completed:**
- **Tests and results:**
- **Problems or findings:**
- **Next step:**
