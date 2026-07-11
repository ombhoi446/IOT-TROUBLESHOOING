import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IoT Assist AI – Smart IoT Device Troubleshooting Chatbot",
  description:
    "AI-powered troubleshooting assistant built using IBM Granite Models and Retrieval-Augmented Generation. Diagnose and fix IoT devices instantly.",
  keywords: "IoT, AI, troubleshooting, IBM Granite, RAG, chatbot, smart devices",
  authors: [{ name: "IoT Assist AI Team" }],
  openGraph: {
    title: "IoT Assist AI",
    description: "Smart IoT Device Troubleshooting with IBM Granite AI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} animated-bg min-h-screen`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
