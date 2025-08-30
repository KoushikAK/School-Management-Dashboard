import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Jost } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });
const jost = Jost({
  weight: ["300", "400", "500", "600", "700"], // Specify desired weights
  subsets: ["latin"], // Specify desired subsets
  display: "swap", // Recommended for better performance
});

export const metadata: Metadata = {
  title: "School Management Dashboard",
  description: "Next.js School Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={jost.className}>{children}</body>
    </html>
  );
}
