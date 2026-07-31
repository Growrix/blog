import { env } from "@/lib/env";

/** Loads GA4 only when measurement ID is configured. */
export function Ga4Snippet() {
  const id = env.ga4MeasurementId;
  if (!id) return null;

  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${id}', { anonymize_ip: true });`,
        }}
      />
    </>
  );
}
