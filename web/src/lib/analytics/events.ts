export const ALLOWED_EVENT_NAMES = [
  "affiliate_click",
  "newsletter_signup",
  "lead_magnet_download",
  "tool_profile_view",
  "comparison_cta_click",
  "sponsor_click",
] as const;

export type AnalyticsEventName = (typeof ALLOWED_EVENT_NAMES)[number];

export function isAllowedEventName(name: string): name is AnalyticsEventName {
  return (ALLOWED_EVENT_NAMES as readonly string[]).includes(name);
}
