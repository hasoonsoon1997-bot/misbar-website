import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/misbar/language-provider";
import { SmoothScrollProvider } from "@/components/misbar/SmoothScrollProvider";
import { OrganizationSchema } from "@/components/seo/schemas";

const arabicSans = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://misbar.de"),
  title: {
    default: "مسبار | إعادة توجيه وشحن الطرود من ألمانيا إلى الخليج",
    template: "%s | مسبار",
  },
  description: "عنوانك الألماني الموثوق. نستلم طرودك المؤهلة في فرانكفورت، نجمعها ونشحنها جواً إلى السعودية والإمارات والكويت وقطر والبحرين وعُمان.",
  keywords: ["شحن من ألمانيا", "إعادة توجيه طرود", "Package Forwarding", "الشحن إلى السعودية", "الشحن إلى الإمارات", "الشحن إلى عُمان", "عنوان ألماني", "تجميع الطرود", "مسبار"],
  alternates: { canonical: "https://misbar.de" },
  openGraph: {
    title: "مسبار | إعادة توجيه وشحن الطرود من ألمانيا إلى الخليج",
    description: "عنوانك الألماني الموثوق. نستلم طرودك المؤهلة في فرانكفورت، نجمعها ونشحنها جواً إلى السعودية والإمارات والكويت وقطر والبحرين وعُمان.",
    url: "https://misbar.de",
    siteName: "مسبار",
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "مسبار | إعادة توجيه وشحن الطرود من ألمانيا إلى الخليج",
    description: "عنوانك الألماني الموثوق. نستلم طرودك المؤهلة في فرانكفورت، نجمعها ونشحنها جواً إلى السعودية والإمارات والكويت وقطر والبحرين وعُمان.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${arabicSans.variable} ${spaceGrotesk.variable}`}>
      <body className="w-full overflow-x-clip bg-[#F4F5F4] text-[#111613] antialiased">
        <OrganizationSchema />
        <SmoothScrollProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
