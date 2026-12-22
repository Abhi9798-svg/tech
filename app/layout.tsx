import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Script from "next/script";
import AppHeader from "./AppHeader";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tech Samprathi 2K27 | NNRG",
  description:
    "A celebration of curiosity, creativity, and code at Nalla Narasimha Reddy Education Society's Group of Institutions.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="dark"
      suppressHydrationWarning
      className={`${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="theme-preference" strategy="beforeInteractive">
          {`try {
  const savedTheme = window.localStorage.getItem("nnrg-color-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.dataset.theme = savedTheme;
    document.documentElement.style.colorScheme = savedTheme;
  }
} catch (error) {
  console.error("Unable to restore the theme preference.", error);
}`}
        </Script>
        <AppHeader />
        {children}
      </body>
    </html>
  );
}
