import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Dreams by DV8 | Hotel in Surulere, Lagos",
    template: "%s | Dreams by DV8",
  },
  description: "Dreams by DV8 is a hotel in Surulere, Lagos, Nigeria.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-cream text-ink antialiased">{children}</body>
    </html>
  );
}
