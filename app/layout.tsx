import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Single-File App Packager — Ship web apps as one executable",
  description: "Package your HTML/CSS/JS web apps into single distributable executables. No server setup, no dependencies. Just one file."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="d3b96988-3f00-490b-8050-b776d177f9ca"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
