
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M-Pesa Direct Pay",
  description:
    "Manage your M-Pesa Paybill collections, STK Push payments and withdrawals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
