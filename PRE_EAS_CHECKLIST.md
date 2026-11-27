# Final Pre-EAS Checklist

Use this right before generating the release build.

## Code and Validation
- [ ] `npm test` passes.
- [ ] `npx expo-doctor` passes.
- [ ] No new errors appear in Problems panel.
- [ ] Web smoke stays green after a fresh reload.

## Product Flow
- [ ] First-run consent gate appears correctly.
- [ ] Onboarding completes in under 60 seconds.
- [ ] Home sleep analysis works with valid bedtime and wake time.
- [ ] Supplements add, intake, and Apply & Analyze work.
- [ ] Premium trial and food analysis render correctly.
- [ ] Lab release analysis renders correctly.

## Platform Coverage
- [ ] iOS cold start smoke completed.
- [ ] iOS warm resume smoke completed.
- [ ] Android cold start smoke completed.
- [ ] Android warm resume smoke completed.
- [ ] Offline fallback checked on at least one native platform.

## Release Ops
- [ ] App version and build number are set for v1.
- [ ] iOS bundle identifier matches store records.
- [ ] Android package matches store records.
- [ ] EAS build profiles are validated.
- [ ] Rollback plan is documented.
- [ ] First-week monitoring owner is assigned.

## Store Submission
- [ ] Privacy policy URL is in store metadata.
- [ ] Terms of use URL is in store metadata.
- [ ] Medical disclaimer is present in store copy.
- [ ] Localized screenshots are prepared.
- [ ] Store description reflects v1 scope.

## Gate
- [ ] Ship only if all code, product, and platform checks above are complete.