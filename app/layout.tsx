import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "./components/SmoothScroll";

const mulish = Mulish({
  subsets: ["latin"],
  variable: "--font-mulish",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Build for Tomorrow — A Hackathon for High Schoolers",
  description:
    "A free one-day hackathon in Philadelphia for high school students ages 13–18. Build projects for Social Good, Health + Sustainability, and Future Tech. January 18, 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={mulish.variable}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
