import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Professional Assessment",
  description:
    "Complete your professional assessment and receive a personalized report",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
