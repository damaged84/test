import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dark Grim Prints",
  description: "Warhammer 40K Resin Druck Shop im Adeptus-Custodes-Stil",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
