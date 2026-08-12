import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { en } from "@/lib/i18n/en";
import { SITE } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: en.meta.title,
  description: en.meta.description,
  keywords: [
    "QA Engineer",
    "Software Testing",
    "QA Lead",
    "Test Manager",
    "Freelance QA",
    "Selenium",
    "Manual Testing",
    "Rami Al-Dhaifani",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    title: en.meta.title,
    description: en.meta.description,
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark')document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${poppins.variable} min-h-full antialiased`}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
