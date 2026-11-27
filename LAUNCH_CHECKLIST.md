# BioHack App Launch Checklist

## Product Readiness
- [ ] First-run onboarding completes in under 60 seconds.
- [ ] Home shows recovery score, trend, and actionable focus text.
- [ ] Supplements flow supports add/edit/intake/analyze without dead ends.
- [ ] Premium entry points are visible from Home and Premium tabs.

## Stability
- [ ] No critical errors in Problems panel.
- [ ] Manual smoke test on Android, iOS, Web.
- [ ] ErrorBoundary verified by forcing a test crash.
- [ ] AsyncStorage migrations validated after app restart.

## Analytics
- [ ] Core events emitted: home_opened, sleep_analysis_applied, supplements_analyze, premium_opened.
- [ ] Debug export from Lab works on at least one mobile device.
- [ ] Event volume remains under local storage limits.
- [ ] Remote analytics endpoint configured in app.json extra.analyticsEndpoint.

## Premium
- [ ] Trial start and premium activation states visible in Premium screen.
- [ ] Premium CTA text updates correctly by state (free/trial/premium).
- [ ] Plan card taps tracked as conversion intent.
- [ ] AI food endpoint configured in app.json extra.aiFoodEndpoint.
- [ ] Premium profile sync endpoint configured in app.json extra.premiumProfileEndpoint.

## Privacy and Safety Controls
- [ ] First-run consent gate is shown and settings are stored.
- [ ] Feature flags (kill-switch) verified in Lab.
- [ ] Crash reports are captured and visible in Lab diagnostics.
- [ ] Crash endpoint configured in app.json extra.crashEndpoint.
- [ ] Feature flags remote URL configured in app.json extra.featureFlagsUrl.

## Legal and Store
- [ ] Add privacy policy URL in store metadata.
- [ ] Add terms of use URL in store metadata.
- [ ] Include medical disclaimer in app/store copy.
- [ ] Prepare localized screenshots and store descriptions.

## Release Operations
- [ ] Build candidate tested from clean install.
- [ ] EAS build profiles are configured and validated.
- [ ] iOS bundle identifier and Android package match store records.
- [ ] Rollback plan documented.
- [ ] Post-release monitoring owner assigned.
- [ ] First-week hotfix window scheduled.
