import type { Metadata } from "next";
import Script from "next/script";
import { origin } from "@/lib/seo";
import "./globals.css";

const measurementId = "G-DKVH1K5VT8";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: "/icon-180.png", sizes: "180x180", type: "image/png" },
  },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {children}
        {process.env.VERCEL_ENV === "production" && (
          <>
            <Script id="google-analytics">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){window.dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${measurementId}');
              `}
            </Script>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} />
          </>
        )}
      </body>
    </html>
  );
}
