import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://thulasireddy.com"),
  title: {
    default: "Thulasi Reddy | DevOps Lead & Cloud Infrastructure Engineer",
    template: "%s | Thulasi Reddy"
  },
  description: "Professional portfolio of Thulasi Reddy, showcasing DevOps engineering, cloud infrastructure, Kubernetes, platform engineering, automation, and independent engineering products.",
  keywords: ["DevOps", "Cloud Infrastructure", "Azure", "Kubernetes", "AKS", "Platform Engineering", "Infrastructure Automation", "Terraform", "CI/CD", "GitOps", "Observability", "ELK", "Docker", "Containers"],
  authors: [{ name: "Thulasi Reddy" }],
  creator: "Thulasi Reddy",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://thulasireddy.com",
    title: "Thulasi Reddy | DevOps Lead & Cloud Infrastructure Engineer",
    description: "Professional portfolio of Thulasi Reddy, showcasing DevOps engineering, cloud infrastructure, Kubernetes, platform engineering, automation, and independent engineering products.",
    siteName: "Thulasi Reddy Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thulasi Reddy | DevOps Lead & Cloud Infrastructure Engineer",
    description: "Professional portfolio of Thulasi Reddy, showcasing DevOps engineering, cloud infrastructure, Kubernetes, platform engineering, automation, and independent engineering products.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <head>
        <link rel="canonical" href="https://thulasireddy.com" />
      </head>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
