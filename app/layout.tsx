import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import ScrollFallback from "../components/ScrollFallback";
import Splash from "../components/splash";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "the Yale Rumpus",
    description: "the Yale Rumpus website",
    icons: {
        icon: "/wah.ico",
    },
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <head>
                {/* Font Awesome Kit or CDN */}
                <link
                    rel="stylesheet"
                    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
                />
                <Script
                    src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"
                    strategy="beforeInteractive"
                />
            </head>
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                {/*<Splash />*/}
                {children}
                <ScrollFallback />
            </body>
        </html>
    );
}
