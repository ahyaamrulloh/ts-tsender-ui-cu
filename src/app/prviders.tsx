"use client"

import * as React from 'react';
import { useState, useEffect } from "react";
import { RainbowKitProvider} from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import config from "@/rainbowkitConfig";

// Impor CSS RainbowKit untuk gaya default
import "@rainbow-me/rainbowkit/styles.css";

// Membuat satu instans QueryClient
const queryClient = new QueryClient();

// Tentukan komponen Penyedia
export function Providers({ children }: { children: React.ReactNode }) {
// Pemeriksaan keamanan hidrasi: pastikan komponen terpasang pada klien sebelum membuat children
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          {/* Hanya render children setelah pemasangan sisi klien */}
           {mounted ? children : null}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
