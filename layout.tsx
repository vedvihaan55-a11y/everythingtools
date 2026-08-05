import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "everythingtools",
  description: "Every tool you need, powered by AI. Free, fast, no sign-up.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
