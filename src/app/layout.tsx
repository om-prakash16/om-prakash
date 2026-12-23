import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AnimatePresence } from "framer-motion";
import SmoothScroll from "@/components/ui/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const BASE_URL = "https://ommee.in";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default:
      "Om Prakash Kumar — US Accounting Professional | AP, AR & Billing Operations",
    template: "%s | Om Prakash Kumar",
  },
  description:
    "US Accounting and Finance Operations professional with approximately 2 years of experience in US accounting workflows at SunTec Web Services. Hands-on exposure to Accounts Payable (AP), Accounts Receivable (AR), billing, invoice processing, BILL.com, and RetailBackbone.",
  keywords: [
    "Om Prakash Kumar",
    "US Accounting Professional",
    "US Accounts Payable Specialist",
    "US Accounts Receivable Specialist",
    "US Accountant",
    "Accounting Associate",
    "AP Analyst",
    "AR Analyst",
    "Billing Specialist",
    "Bookkeeper",
    "O2C Associate",
    "P2P Associate",
    "Finance Operations Associate",
    "BILL.com",
    "RetailBackbone",
    "SunTec Web Services",
    "Invoice Processing",
    "Bank Reconciliation",
    "Vendor Reconciliation",
    "QuickBooks Online",
  ],
  authors: [{ name: "Om Prakash Kumar", url: "https://linkedin.com/in/om-prakash-kr/" }],
  creator: "Om Prakash Kumar",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Om Prakash Kumar — US Accounting Portfolio",
    title:
      "Om Prakash Kumar — US Accounting | Accounts Payable | Accounts Receivable | Billing Operations",
    description:
      "US Accounting and Finance Operations professional with ~2 years of experience at SunTec Web Services. Experienced in AP/AR workflows, billing, invoice verification, BILL.com, and RetailBackbone.",
    images: [
      {
        url: "/img/om2.jpeg",
        width: 1200,
        height: 630,
        alt: "Om Prakash Kumar — US Accounting Professional",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Om Prakash Kumar — US Accounting | AP & AR | Billing Operations",
    description:
      "US Accounting & Finance Operations | Accounts Payable (AP) | Accounts Receivable (AR) | BILL.com | RetailBackbone | SunTec Web Services.",
    images: ["/img/om2.jpeg"],
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="me" href="https://linkedin.com/in/om-prakash-kr/" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <meta name="theme-color" content="#060611" />
        <meta name="color-scheme" content="dark" />
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Om Prakash Kumar",
              url: BASE_URL,
              email: "mailto:prakash.om.global@gmail.com",
              sameAs: ["https://linkedin.com/in/om-prakash-kr/"],
              jobTitle: "Process Associate – US Accounting Operations",
              worksFor: {
                "@type": "Organization",
                name: "SunTec Web Services",
              },
              knowsAbout: [
                "US Accounting",
                "Accounts Payable (AP)",
                "Accounts Receivable (AR)",
                "Billing Operations",
                "BILL.com",
                "RetailBackbone",
                "Invoice Processing",
                "Vendor Reconciliation",
                "Customer Account Reconciliation",
                "Bank Reconciliation",
                "Order-to-Cash (O2C)",
                "Procure-to-Pay (P2P)",
                "Finance Operations",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${jakarta.variable} ${jetbrainsMono.variable} antialiased overflow-x-hidden`}
        style={{
          fontFamily: "var(--font-inter), system-ui, -apple-system, sans-serif",
        }}
      >
        <div className="noise-overlay" />
        <SmoothScroll>
          <AnimatePresence mode="wait">{children}</AnimatePresence>
        </SmoothScroll>
      </body>
    </html>
  );
}
