import "outstatic/outstatic.css";
import { Outstatic } from "outstatic";
import { OstClient } from "outstatic/client";

// The dashboard depends on the logged-in user and the URL, so it is rendered on each request
// instead of being prerendered (needed because cacheComponents is on in next.config.ts).
export const instant = false;

/**
 * The Outstatic dashboard. Every /outstatic/... path is handled here.
 * In Next 16 `params` is a Promise, so it is awaited before being handed to Outstatic.
 */
export default async function Page({ params }: { params: Promise<{ ost?: string[] }> }) {
  const { ost = [] } = await params;
  const ostData = await Outstatic();
  return <OstClient ostData={ostData} params={{ ost }} />;
}
