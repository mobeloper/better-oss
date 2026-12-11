import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const description =
  "A Claude Code plugin that helps you find, claim, plan and ship a pull request to someone else's open source repo. It grades and drafts. You post every word yourself.";

export const metadata = {
  title: "better-oss",
  description,
  icons: { icon: "/icon.png" },
  openGraph: {
    title: "better-oss",
    description,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
