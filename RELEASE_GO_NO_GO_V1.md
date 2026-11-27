# BioHack App v1 Go/No-Go

Date: 2026-04-09
Scope: first public release candidate

## Decision
Go for web validation and internal release prep.

No-go for store submission until iOS and Android smoke runs are completed on a real device or simulator.

## Go Criteria
- `npx expo-doctor` passes.
- `npm test` passes.
- Web smoke is green for the verified release path.
- Home sleep analysis works with valid input.
- Web share/export no longer throws a browser runtime error.

## No-Go Criteria
- Any Critical or High issue remains open.
- iOS or Android smoke has not been executed.
- Offline fallback still crashes.
- Consent, analytics, crash reporting, or premium flows regress.

## Current Status
- Go criteria met for web and repo validation.
- No-go remains only because iOS/Android are still blocked in this environment.

## Open Items
- Run iOS smoke.
- Run Android smoke.
- Recheck warm resume on both mobile platforms.
- Confirm release build from a clean install.