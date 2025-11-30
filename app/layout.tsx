import type { Metadata } from "next";
import { Roboto_Mono } from "next/font/google";
import "./globals.css";

const mainFont = Roboto_Mono ({
  weight: "400",
  subsets: ["latin"],
});

// const nablaFont = Nabla ({
//   weight: "400",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "IVDL",
  description: "Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${mainFont.className}`}
      >
      {children}
      </body>
    </html>
  );
}
