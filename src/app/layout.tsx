import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shruti Sridhar | AI Engineer | LLM Systems | RAG Architectures",
  description:
    "Portfolio of Shruti Sridhar, MS Computer Engineering at NYU. GenAI, LLMs, RAG, and production-grade ML systems.",
  keywords: [
    "AI Engineer",
    "Machine Learning",
    "LLM",
    "RAG",
    "NLP",
    "Shruti Sridhar",
    "Portfolio",
    "NYU",
    "Deep Learning",
    "FastAPI",
    "Python",
  ],
  authors: [{ name: "Shruti Sridhar" }],
  openGraph: {
    title: "Shruti Sridhar | AI Engineer",
    description:
      "Building scalable LLM systems, multi-agent pipelines, and production-grade retrieval architectures.",
    type: "website",
    locale: "en_US",
    siteName: "Shruti Sridhar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shruti Sridhar | AI Engineer",
    description:
      "Building scalable LLM systems, multi-agent pipelines, and production-grade retrieval architectures.",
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
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
