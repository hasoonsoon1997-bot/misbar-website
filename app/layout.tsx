import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/misbar/language-provider";
import { OrganizationSchema } from "@/components/seo/schemas";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://misbar.de"),
  title: {
    default: "مسبار | إعادة توجيه وشحن الطرود من ألمانيا إلى الخليج",
    template: "%s | مسبار",
  },
  description: "عنوانك الألماني الموثوق. استلم طرودك من أي متجر أوروبي، نجمعها ونشحنها جواً إلى السعودية والإمارات والكويت وقطر والبحرين خلال 3-5 أيام.",
  keywords: ["شحن من ألمانيا", "إعادة توجيه طرود", "Package Forwarding", "الشحن إلى السعودية", "الشحن إلى الإمارات", "عنوان ألماني", "تجميع الطرود", "مسبار"],
  alternates: { canonical: "https://misbar.de" },
  openGraph: {
    title: "مسبار | إعادة توجيه وشحن الطرود من ألمانيا إلى الخليج",
    description: "عنوانك الألماني الموثوق. استلم طرودك من أي متجر أوروبي، نجمعها ونشحنها جواً إلى السعودية والإمارات والكويت وقطر والبحرين خلال 3-5 أيام.",
    url: "https://misbar.de",
    siteName: "مسبار",
    locale: "ar_SA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "مسبار | إعادة توجيه وشحن الطرود من ألمانيا إلى الخليج",
    description: "عنوانك الألماني الموثوق. استلم طرودك من أي متجر أوروبي، نجمعها ونشحنها جواً إلى السعودية والإمارات والكويت وقطر والبحرين خلال 3-5 أيام.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${inter.variable}`}>
      <body className="bg-[#05121F] text-white antialiased">
        <OrganizationSchema />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
