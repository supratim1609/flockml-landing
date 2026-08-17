import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FlockML - Browser-Native Distributed AI Engine",
  description: "A zero-install WebGPU and WebAssembly execution runtime that allows developers to run and shard large language models across distributed edge nodes.",
  metadataBase: new URL("https://flockml.qd.je"),
  openGraph: {
    title: "FlockML - Browser-Native Distributed AI Engine",
    description: "Executing 70B & 405B LLM workloads with WebGPU and BitNet 1.58-bit quantization.",
    url: "https://flockml.qd.je",
    siteName: "FlockML",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FlockML - Browser-Native Distributed AI Engine",
    description: "Executing 70B & 405B LLM workloads with WebGPU and BitNet 1.58-bit quantization.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} font-sans bg-[#000000] text-[#EDEDED] antialiased selection:bg-white selection:text-black min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
