import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "दादी और बंदर का बर्फ़ का घर | Rajasthan Ice House Cartoon",
  description: "राजस्थान की गर्मी में दादी और बंदर की मज़ेदार कहानी - बर्फ़ का घर बनाने की रोमांचक यात्रा",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body className="antialiased bg-gradient-to-b from-orange-100 via-yellow-50 to-blue-50">
        {children}
      </body>
    </html>
  );
}
