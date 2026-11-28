import type { Metadata, Viewport } from "next";
import {cookies} from "next/headers";
import LocaleProvider from "./locale-provider";
import {getLocale, LOCALE_COOKIE, APP_NAME} from "../lib/locale";
import "./globals.css";

const appMetadata: Metadata = {
  applicationName: APP_NAME,
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: APP_NAME, statusBarStyle: "default" },
  other: {
    "apple-mobile-web-app-capable": "yes",
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = getLocale((await cookies()).get(LOCALE_COOKIE)?.value);
  return {
    ...appMetadata,
    title: APP_NAME,
    description: locale === 'sv' ? 'Recept, tillagning och portionsberäkning för skolköket.' :
      'Công thức, quy trình và định lượng cho bếp trường học.',
  };
}

export const viewport: Viewport = {
  width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#153e34",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = getLocale((await cookies()).get(LOCALE_COOKIE)?.value);
  return (
    <html lang={locale}>
      <body className="antialiased"><LocaleProvider initialLocale={locale}>{children}</LocaleProvider></body>
    </html>
  );
}
