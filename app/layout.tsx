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

const siteDescription =
  "Yash is a Computer Science student at the University of Waterloo and a Business student at Wilfrid Laurier University. Since starting his full-stack development journey in 2021, he has grown especially passionate about backend technologies and scalable systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://yhbarve.me"),
  title: {
    default: "Yash Barve",
    template: "%s | Yash Barve",
  },
  description: siteDescription,
  applicationName: "Yash Barve",
  authors: [{ name: "Yash Barve", url: "https://yhbarve.me" }],
  creator: "Yash Barve",
  publisher: "Yash Barve",
  keywords: [
    "Yash Barve",
    "Yash Harshal Barve",
    "software engineer",
    "University of Waterloo",
    "portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Yash Barve",
    title: "Yash Barve",
    description: siteDescription,
    images: [
      {
        url: "/metadata/cover-image-wide.png",
        width: 1200,
        height: 630,
        alt: "Yash Barve",
      },
      {
        url: "/metadata/cover-image-square.png",
        width: 2000,
        height: 2000,
        alt: "Yash Barve",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@yhbarve",
    creator: "@yhbarve",
    title: "Yash Barve",
    description: siteDescription,
    images: [
      {
        url: "/metadata/cover-image-wide.png",
        width: 1200,
        height: 630,
        alt: "Yash Barve",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "_PntvROD-8HejKcSOB_Wakl_2E_o992HMmMAqPFnOk8",
  },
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
