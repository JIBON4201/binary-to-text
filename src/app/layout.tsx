import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteName = "Binary Converter";
// NOTE: Replace with the actual production domain before deploying.
// Do not use localhost as the production canonical URL.
const siteUrl = "https://binaryconverter.example.com";

export const metadata: Metadata = {
  title: "Binary to Text Converter – Free Online Binary Translator",
  description:
    "Convert binary to text online with our free binary translator. Decode binary code into readable English text and convert text into binary instantly.",
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  robots: "index, follow",
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Binary to Text Converter – Free Online Binary Translator",
    description:
      "Convert binary to text online with our free binary translator. Decode binary code into readable English text and convert text into binary instantly.",
    url: siteUrl,
    siteName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Binary to Text Converter – Free Online Binary Translator",
    description:
      "Convert binary to text online with our free binary translator. Decode binary code into readable English text and convert text into binary instantly.",
    creator: "@binaryconverter",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  const webApplication = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: siteName,
    url: siteUrl,
    description:
      "Free online tool to convert binary code to text and text to binary. Runs entirely in the browser, no server required.",
    applicationCategory: "UtilityApplication",
    operatingSystem: "Web Browser",
  };

  const webSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: siteUrl,
    description:
      "Free online binary to text converter and text to binary converter.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}`,
      "query-input": "required",
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How does binary convert into text?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Each 8-bit group represents one character code in UTF-8. The converter reads each byte, converts it to a number, and maps that number to the corresponding character.",
        },
      },
      {
        "@type": "Question",
        name: "What does an 8-bit binary sequence represent?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "An 8-bit sequence is one byte — eight zeros and ones that together encode a single character, number, punctuation mark, or symbol.",
        },
      },
      {
        "@type": "Question",
        name: "Can ordinary text be encoded as binary?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Yes. Switch to Text to Binary mode, enter your text, and the converter will encode each character into an 8-bit binary group separated by spaces.",
        },
      },
      {
        "@type": "Question",
        name: "Does the converter handle Unicode characters and emoji?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Yes. It uses UTF-8 encoding, which supports international characters, accented letters, and emoji alongside standard English text.",
        },
      },
      {
        "@type": "Question",
        name: "Why do some binary strings contain spaces?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Spaces separate each 8-bit byte to make the output easier to read. The converter also accepts continuous strings without spaces, as long as the total bit count divides evenly by eight.",
        },
      },
      {
        "@type": "Question",
        name: "Does my input leave my browser?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "No. All conversion happens locally in your web browser. Nothing is uploaded to a server or sent over the network.",
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <meta name="google-site-verification" content="VIb4fmDuoxqGe2QStpTZEiC1efFX-r-dR8JzjY_BgX8" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          id="binary-converter-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([webSite, webApplication, faqPage]),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#ffffff] text-[#14213D] antialiased">
        {children}
      </body>
    </html>
  );
}
