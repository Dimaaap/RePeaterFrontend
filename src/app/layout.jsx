import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  subsets: ["latin", "cyrillic"],
  variable: "--font-onest",
  display: "swap"
});

export const metadata = {
  title: "RePeater",
  description: "Vocabluary learning application",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="uk"
      className={`${onest.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
