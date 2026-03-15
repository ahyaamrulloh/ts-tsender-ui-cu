"use client" // Essential for client-side logic

import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { anvil, zksync, mainnet, sepolia } from "wagmi/chains"; // Import your desired chains
import {http} from "wagmi";

// Retrieve the WalletConnect Project ID from environment variables
const walletConnectProjectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID!;

// Basic error handling for missing Project ID
if (!walletConnectProjectId) {
  throw new Error(
    "Error: NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID is not defined. Please set it in your .env.local file",
  );
}

export default getDefaultConfig({
  appName: "Tsender", // Name dApp
  projectId: walletConnectProjectId, // WalletConnect Cloud Project ID
  chains: [mainnet, zksync, sepolia, anvil], // Array of chains your dApp supports
  ssr: true, // Set to false for static sites or if not heavily using SSR with wagmi
  transports: {
    [mainnet.id]: http("https://eth.llamarpc.com"),  // ⬅️ ini yang fix "Failed to fetch"
  },
});
