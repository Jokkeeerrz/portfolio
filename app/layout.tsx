import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "John Patrick Pineda | Game Designer & Backend Developer",
  description: "Portfolio of John Patrick Pineda, a game designer, programmer, and backend developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en"><body>{children}</body></html>;
}
