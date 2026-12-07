import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "VEX DIGITAL STORE",
  description: "Digital products, subscriptions and gaming services",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
