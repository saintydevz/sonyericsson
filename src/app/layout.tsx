import type { Metadata } from "next";
import { Inter, Fredoka } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
    title: "Sony Ericsson Action - Ramadan Special",
    description: "Limited Edition Vintage Sony Ericsson Items. Exclusive Ramadan Offers in Cairo.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${fredoka.variable} font-sans`}>
                <div className="relative min-h-screen bg-white">
                    {/* Ramadan Background Elements could go here or in page.tsx */}
                    <main>{children}</main>
                </div>
            </body>
        </html>
    );
}
