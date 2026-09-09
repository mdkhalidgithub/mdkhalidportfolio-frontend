import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Md Khalid | Software Engineer | Full Stack Developer",
  description:
    "Md Khalid is a Software Engineer specializing in full-stack web development, React.js, Next.js, Node.js, backend systems, REST APIs, and AI-powered applications.",
  keywords: [
    "Md Khalid",
    "Software Engineer",
    "Full Stack Developer",
    "MERN Stack",
    "Next.js",
    "React.js",
    "Node.js",
    "Express.js",
    "FastAPI",
    "Python",
    "MongoDB",
    "Portfolio",
  ],
  authors: [{ name: "Md Khalid", url: "https://github.com/mdkhalidgithub" }],
  creator: "Md Khalid",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/mdkhalidgithub",
    title: "Md Khalid | Software Engineer | Full Stack Developer",
    description:
      "Software Engineer specializing in full-stack web development, scalable backend systems, modern React applications, and AI-powered solutions.",
    siteName: "Md Khalid Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Md Khalid — Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Khalid | Software Engineer | Full Stack Developer",
    description:
      "Software Engineer specializing in full-stack web development, scalable backend systems, modern React applications, and AI-powered solutions.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#080B1A",
  width: "device-width",
  initialScale: 1,
};

import { ThemeProvider } from "@/context/ThemeContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Md Khalid",
    jobTitle: "Software Engineer",
    url: "https://github.com/mdkhalidgithub",
    sameAs: [
      "https://github.com/mdkhalidgithub",
      "https://www.linkedin.com/in/md-khalid-6a33b5251",
      "https://leetcode.com/u/mdkhalid07",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Maharishi Markandeshwar (Deemed to be University)",
    },
    knowsAbout: [
      "JavaScript",
      "Java",
      "SQL",
      "Python",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "FastAPI",
      "RESTful APIs",
      "WebSockets",
      "Docker",
    ],
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('khalid_portfolio_theme');
                  var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
                  var root = document.documentElement;
                  if (theme === 'dark') {
                    root.classList.add('dark');
                    root.classList.remove('light');
                    root.style.colorScheme = 'dark';
                  } else {
                    root.classList.remove('dark');
                    root.classList.add('light');
                    root.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.svg" sizes="any" />
      </head>
      <body className="bg-slate-50 text-slate-900 dark:bg-[#080B1A] dark:text-slate-100 antialiased selection:bg-purple-900/70 selection:text-white transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

