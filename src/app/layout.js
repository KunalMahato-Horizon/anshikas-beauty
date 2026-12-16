
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Anshika's Beauty Salon, Makeover & Academy",
    template: "%s | Anshika's Beauty",
  },

  description:
    "Discover professional beauty services, bridal makeovers, hair styling and beauty courses at Anshika's Beauty Salon, Makeover & Academy in Chandankiyari, Bokaro, Jharkhand.",

  keywords: [
    "Anshika's Beauty Salon",
    "Beauty Parlour in Chandankiyari",
    "Beauty Salon in Bokaro",
    "Bridal Makeup",
    "Makeover",
    "Beauty Academy",
    "Beauty Courses in Bokaro",
    "Hair Styling",
  ],

  authors: [{ name: "Anshika's Beauty Salon" }],

  openGraph: {
    title: "Anshika's Beauty Salon, Makeover & Academy",
    description:
      "Beauty, elegance and confidence. Explore our beauty services, makeovers and professional beauty courses in Chandankiyari, Bokaro.",
    locale: "en_IN",
    type: "website",
    siteName: "Anshika's Beauty",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {children}
      </body>
    </html>
  );
}
