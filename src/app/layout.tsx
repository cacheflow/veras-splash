import { Outfit } from "next/font/google";
import "./globals.css";
import { PrimeReactProvider } from "primereact/api";
import { SidebarProvider } from "@/context/SidebarContext";
import { ThemeProvider } from "@/context/ThemeContext";

const outfit = Outfit({
  subsets: ["latin"],
});

const baseUrl = process.env.NEXT_PUBLIC_URL;

const title = "Veras | AI that helps protect your platform's community.";
const description =
  "Trust & safety for online platforms. Veras watches account activity, investigates what's wrong, and enforces your policies—so the people on your platform feel safe coming back.";

export const metadata = {
  metadataBase: new URL(baseUrl || "https://onveras.com"),
  title,
  description,

  openGraph: {
    title,
    description,
    url: baseUrl,
    siteName: "Veras",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Veras: AI that helps protect your platform's community.",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
    creator: "@verasdev", // change if needed
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/images/favicon.ico" />
      </head>
      <body
        className={`${outfit.className} bg-[#07080a] text-[#f3f4f6] antialiased overflow-x-hidden`}
      >
        <PrimeReactProvider>
          <ThemeProvider>
            <SidebarProvider>{children}</SidebarProvider>
          </ThemeProvider>
        </PrimeReactProvider>
      </body>
    </html>
  );
}
