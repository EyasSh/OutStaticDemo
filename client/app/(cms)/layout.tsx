import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Outstatic",
};

/**
 * Root layout for the Outstatic dashboard (/outstatic).
 * It is a separate root layout so the site's own styles and fonts don't leak into the CMS.
 */
export default function CmsLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body id="outstatic">{children}</body>
    </html>
  );
}
