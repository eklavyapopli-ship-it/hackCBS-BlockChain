// lib/wagmi.ts
"use client";

import { WagmiProvider, createConfig, http } from "wagmi";
import { mainnet, polygon, sepolia, polygonMumbai } from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RainbowKitProvider, getDefaultConfig } from "@rainbow-me/rainbowkit";

const config = getDefaultConfig({
  appName: "TrustChain",
  projectId: "YOUR_WALLETCONNECT_PROJECT_ID", // get from cloud.walletconnect.com
  chains: [mainnet, polygon, sepolia, polygonMumbai],
  transports: {
    [mainnet.id]: http(),
    [polygon.id]: http(),
    [sepolia.id]: http(),
    [polygonMumbai.id]: http(),
  },
});

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>{children}</RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
