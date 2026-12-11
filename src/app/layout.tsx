import type { Metadata } from "next";
import { ASMRStaticBackground } from "@/components/ui/asmr-background";
import { TerminalIntro } from "@/components/ui/TerminalIntro";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jonathan Celis | Software Engineer",
  description:
    "The portfolio of Jonathan Celis, a U.S. Army veteran building a future in software development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col" style={{ isolation: "isolate" }}>
        <ASMRStaticBackground />
        <TerminalIntro />
        {children}
      </body>
    </html>
  );
}
