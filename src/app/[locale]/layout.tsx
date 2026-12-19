import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import DocumentLayout from "../../layouts/document-layout";
import { isLocale } from "../../i18n";
import { siteConfig } from "../../lib/seo";
export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "Marcelo Cagara | Full-Stack Developer",
  description: siteConfig.description,
  alternates: { canonical: "/" },
  icons: { icon: "/marcelo.png" },
  openGraph: { images: ["/marcelo.png"] },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DocumentLayout locale={locale}>{children}</DocumentLayout>;
}
