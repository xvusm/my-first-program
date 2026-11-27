function envString(name, fallback = "") {
  const value = process.env[name];
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return trimmed || fallback;
}

function envBool(name, fallback = false) {
  const value = process.env[name];
  if (typeof value !== "string") return fallback;
  const normalized = value.trim().toLowerCase();
  if (["1", "true", "yes", "on"].includes(normalized)) return true;
  if (["0", "false", "no", "off"].includes(normalized)) return false;
  return fallback;
}

module.exports = ({ config }) => {
  const baseExtra = config?.extra || {};

  return {
    ...config,
    extra: {
      ...baseExtra,
      analyticsEndpoint: envString("ANALYTICS_ENDPOINT", baseExtra.analyticsEndpoint || ""),
      crashEndpoint: envString("CRASH_ENDPOINT", baseExtra.crashEndpoint || ""),
      featureFlagsUrl: envString("FEATURE_FLAGS_URL", baseExtra.featureFlagsUrl || ""),
      aiFoodEndpoint: envString("AI_FOOD_ENDPOINT", baseExtra.aiFoodEndpoint || ""),
      premiumProfileEndpoint: envString(
        "PREMIUM_PROFILE_ENDPOINT",
        baseExtra.premiumProfileEndpoint || ""
      ),
      rolloutChannel: envString("ROLLOUT_CHANNEL", baseExtra.rolloutChannel || "trial"),
      freeReleaseMode: envBool("FREE_RELEASE_MODE", Boolean(baseExtra.freeReleaseMode)),
    },
  };
};
