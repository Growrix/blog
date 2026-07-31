export type AppEnv = "local" | "preview" | "production";

function read(name: string): string {
  return (process.env[name] ?? "").trim();
}

export const env = {
  appUrl: read("NEXT_PUBLIC_APP_URL") || "http://localhost:3000",
  siteName:
    read("NEXT_PUBLIC_SITE_NAME") || "AI Content and Affiliate Platform",
  appEnv: (read("APP_ENV") || "local") as AppEnv,
  clerkPublishableKey: read("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY"),
  clerkSecretKey: read("CLERK_SECRET_KEY"),
  sanityProjectId: read("NEXT_PUBLIC_SANITY_PROJECT_ID"),
  sanityDataset: read("NEXT_PUBLIC_SANITY_DATASET") || "production",
  sanityApiVersion: read("NEXT_PUBLIC_SANITY_API_VERSION") || "2026-07-31",
  sanityReadToken: read("SANITY_API_READ_TOKEN"),
  sanityWebhookSecret: read("SANITY_WEBHOOK_SECRET"),
  supabaseUrl: read("NEXT_PUBLIC_SUPABASE_URL"),
  supabaseAnonKey: read("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  supabaseServiceRoleKey: read("SUPABASE_SERVICE_ROLE_KEY"),
  sendgridApiKey: read("SENDGRID_API_KEY"),
  sendgridFromEmail: read("SENDGRID_FROM_EMAIL") || "noreply@example.com",
  beehiivApiKey: read("BEEHIIV_API_KEY"),
  beehiivPublicationId: read("BEEHIIV_PUBLICATION_ID"),
  ga4MeasurementId: read("NEXT_PUBLIC_GA4_MEASUREMENT_ID"),
  sentryDsn: read("SENTRY_DSN") || read("NEXT_PUBLIC_SENTRY_DSN"),
  larkWebhookUrl: read("LARK_WEBHOOK_URL"),
};

export function hasClerk(): boolean {
  return Boolean(env.clerkPublishableKey && env.clerkSecretKey);
}

export function hasSanity(): boolean {
  return Boolean(env.sanityProjectId);
}

export function hasSupabase(): boolean {
  return Boolean(env.supabaseUrl && env.supabaseServiceRoleKey);
}

export function hasBeehiiv(): boolean {
  return Boolean(env.beehiivApiKey && env.beehiivPublicationId);
}
