import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Source_Sans_3 } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import AdminLTELayout from "@/components/AdminLTELayout";

export const instant = false;

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-source-sans",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "AkademikNext - Sistem Informasi Akademik",
  description: "Sistem Informasi Akademik Mahasiswa berbasis AdminLTE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${sourceSans.variable} ${plusJakarta.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Font Awesome Icons */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.2/css/all.min.css"
        />
        {/* Bootstrap 4 */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css"
        />
        {/* AdminLTE 3 */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/admin-lte@3.2.0/dist/css/adminlte.min.css"
        />
      </head>
      <body className="hold-transition sidebar-mini layout-fixed">
        <AdminLTELayout>{children}</AdminLTELayout>

        {/* jQuery, Bootstrap 4, AdminLTE 3 Scripts dengan strategy="afterInteractive" */}
        <Script
          src="https://cdn.jsdelivr.net/npm/jquery@3.6.4/dist/jquery.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn.jsdelivr.net/npm/admin-lte@3.2.0/dist/js/adminlte.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
