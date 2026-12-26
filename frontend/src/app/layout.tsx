import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "4D Human Digital Twin | Predictive Human Intelligence",
  description:
    "A research platform for 3D human reconstruction, motion intelligence and predictive movement analysis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
