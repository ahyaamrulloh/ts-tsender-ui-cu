import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./prviders"; // import the provides component
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Tsender",
  description: "A simple ERC20 token sender dApp",
};

export default function RootLayout( {children}: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
         {/* Wrap the entire body content with Providers */}
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
