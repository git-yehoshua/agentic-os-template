import type { ReactNode } from "react";

export const metadata = {
  title: "OCR-BOT Setup Shell",
  description: "Setup baseline only. Business behavior is intentionally unresolved.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
