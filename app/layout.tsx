import type { Metadata } from "next";
import { Geist_Mono, Josefin_Sans, Quicksand, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";
import { ThemeProvider } from "./components/ThemeProvider";
import { getThemeBootScript } from "./theme";

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
});

const josefinSans = Josefin_Sans({
  variable: "--font-josefin-sans",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Yash Barve",
  description: "Yash's personal website",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${quicksand.variable} ${josefinSans.variable} ${geistMono.variable} ${sourceSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: getThemeBootScript() }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-[14px] leading-[1.5]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
