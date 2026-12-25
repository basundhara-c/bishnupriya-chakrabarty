import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bishnupriya Chakrabarty · Hindustani Classical Vocalist",
  description:
    "Listen to Bishnupriya Chakrabarty, a Hindustani classical vocalist and teacher in Kolkata. Explore her khayal, thumri, dadra and bhajan recordings.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
