import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Doxie - HTML to PDF",
  description: "Convert HTML to PDF with Doxie",
};

export default function HtmlPdfLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <React.Fragment>{children}</React.Fragment>;
}
