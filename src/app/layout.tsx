import type { Metadata, Viewport } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Apex Dental Hospital | Advanced Dental Clinic in Ramanayyapeta, Kakinada",
  description: "Experience world-class, premium dental treatments at Apex Dental Hospital, Ramanayyapeta, Andhra Pradesh. Specializing in Dental Implants, Root Canal Treatments, Smile Makeovers, and Orthodontics with state-of-the-art European-standard technology.",
  keywords: [
    "Apex Dental Hospital",
    "Dentist in Ramanayyapeta",
    "Dental clinic in Kakinada",
    "Best dentist in Andhra Pradesh",
    "Dental Implants Kakinada",
    "Root Canal Treatment Ramanayyapeta",
    "Smile Makeover Andhra Pradesh",
    "Premium Dental Hospital Kakinada"
  ],
  authors: [{ name: "Apex Dental Hospital" }],
  openGraph: {
    title: "Apex Dental Hospital | Advanced Dental Clinic in Ramanayyapeta",
    description: "Experience world-class dental care with state-of-the-art technology at Apex Dental Hospital.",
    url: "https://apexdentalhospital.com",
    siteName: "Apex Dental Hospital",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0ea5e9",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
        {children}
      </body>
    </html>
  );
}
