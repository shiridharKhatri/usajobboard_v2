import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Part-Time USA | Simple Job Board",
  description: "A minimalist job board for part-time opportunities in the USA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex justify-center min-h-screen">
        <div className="w-full max-w-[1100px] flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
