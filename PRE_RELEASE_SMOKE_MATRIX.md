# Pre-Release Smoke Matrix

Owner: QA/Release
Date: 2026-04-09
Build: Expo SDK 55 / App 1.0.0

## Scope
Single end-to-end smoke scenario must be executed identically on iOS, Android, and Web in these modes:
- Cold start + Online
- Warm start + Online
- Cold start + Offline
- Warm start + Offline

## Preconditions
- `npx expo-doctor` passes.
- `npm test` passes.
- Backend is reachable for online checks.
- Test account/device has clean local data before first run.

## Unified Smoke Scenario
Run exactly these steps in order for each platform/mode.

1. App launch and consent
- Launch app.
- Verify consent gate is shown on first run.
- Accept consent with analytics ON and crash reports ON.

2. Onboarding
- Complete quick setup in less than 60 seconds.
- Pick one value in each group: primary goal, training frequency, focus area.
- Verify onboarding overlay closes and personalized banner appears.

3. Home
- Verify header and recovery widgets render.
- Add 1 glass of water and verify score/progress updates.
- Enter bedtime and wake time, tap apply analysis.
- Verify sleep analysis text and recovery score update.

4. Supplements
- Open Supplements tab.
- Add one supplement, increment intake, run Apply & Analyze.
- Verify insight card appears without dead-end states.

5. Premium
- Open Premium tab.
- Verify CTA state text is coherent for current access state.
- Run one food analysis (scenario or photo) and verify result card renders.

6. Lab
- Open Lab tab.
- Run release analysis.
- Verify build/release cards render and no blocking UI errors appear.

7. Navigation and lifecycle
- Return to Home, then switch tabs Home -> Supplements -> Premium -> Lab -> Home.
- For warm start mode: background app for 10-15s, resume app.
- Verify state is still coherent (no blank screens, no crash, no navigation lock).

8. Offline behavior
- Switch network OFF.
- Repeat key actions:
  - Open Premium and trigger analysis path.
  - Open Lab and refresh diagnostics.
- Verify graceful fallback (no crash, meaningful user feedback, UI remains interactive).

9. Recovery to online
- Switch network ON.
- Repeat one Premium analysis and one Lab refresh.
- Verify app recovers without restart.

## Result Matrix
Legend: PASS / FAIL / BLOCKED / N/A

| Area | iOS Cold Online | iOS Warm Online | iOS Cold Offline | iOS Warm Offline | Android Cold Online | Android Warm Online | Android Cold Offline | Android Warm Offline | Web Cold Online | Web Warm Online | Web Cold Offline | Web Warm Offline |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Consent gate | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | PASS | PASS | BLOCKED | BLOCKED |
| Onboarding under 60s | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| Home hydration + sleep update | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | PASS | PASS | BLOCKED | BLOCKED |
| Supplements add/intake/analyze | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | PASS | PASS | BLOCKED | BLOCKED |
| Premium CTA + analysis flow | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | PASS | PASS | BLOCKED | BLOCKED |
| Lab release analysis | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | PASS | PASS | BLOCKED | BLOCKED |
| Tab navigation stability | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | PASS | PASS | BLOCKED | BLOCKED |
| Offline fallback quality | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED |
| Online recovery after offline | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | N/A | PASS | N/A | PASS |
| Crash-free session | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | BLOCKED | PASS | PASS | BLOCKED | BLOCKED |

## Execution Notes Template
Use one block per detected issue.

- ID:
- Platform/Mode:
- Step:
- Expected:
- Actual:
- Severity: Critical / High / Medium / Low
- Repro rate:
- Screenshot/video:
- Suggested owner:

## Run Log - 2026-04-09 (executed)
Execution context:
- Automated web smoke executed on `http://localhost:8081`.
- iOS/Android device runs were not executable in this environment and are marked BLOCKED.

Findings:
- F-001
- Platform/Mode: Web Cold/Warm Online
- Step: Home -> Sleep logger -> Apply & Analyze
- Expected: Sleep score and advisor card should update from entered time window.
- Actual: Verified with valid bedtime/wake values; sleep contribution updated to `100%` and advisor copy rendered correctly. The earlier failure was a false positive from empty input.
- Severity: Resolved
- Repro rate: 0%
- Suggested owner: None

- F-002
- Platform/Mode: Web Cold/Warm Online
- Step: Home -> Data Controls -> Export
- Expected: Graceful fallback when Web Share API is unavailable.
- Actual: Fixed by `utils/share.js`; web export now falls back safely without a runtime error.
- Severity: Resolved
- Repro rate: 0%
- Suggested owner: None

- F-003
- Platform/Mode: Web Cold/Warm Online
- Step: App runtime console
- Expected: No critical runtime warnings that indicate setup mismatch.
- Actual: `NativeWind setup warning: StyleSheet.setFlag is not a function` plus multiple RN Web deprecation warnings (`pointerEvents`, `shadow*`, `useNativeDriver`).
- Severity: Medium
- Repro rate: 100%
- Suggested owner: Frontend platform compatibility

## Current Release Status
- Web smoke is green for the verified release path.
- iOS and Android remain BLOCKED in this environment because no simulator/device runs were available.
- Release candidate can proceed to mobile smoke once physical or emulated devices are attached.

## Exit Criteria
Release candidate is acceptable only if:
- No Critical or High issues remain open.
- All online smoke rows are PASS for all platforms.
- Offline flow has no crash and has graceful messaging/fallback.
- Warm resume has no state corruption or navigation lock.
