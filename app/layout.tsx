import type { Metadata } from "next";
import CursorSpotlight from "./components/CursorSpotlight";
import "./globals.css";

export const metadata: Metadata = {
  title: "Keanu Website",
  description: "Keanu Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CursorSpotlight />
        {children}
      </body>
    </html>
  );
}
