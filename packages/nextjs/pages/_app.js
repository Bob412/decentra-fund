import React from "react";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { WagmiConfig, createConfig } from "wagmi";
import { sepolia, mainnet, polygon, arbitrum, hardhat } from "wagmi/chains";
import { ConnectKitProvider, getDefaultConfig } from "connectkit";
import {
  RainbowKitProvider,
  getDefaultWallets,
  darkTheme,
  lightTheme,
} from "@rainbow-me/rainbowkit";

import Layout from "../components/Layout";

import "../styles/globals.css";
import "@rainbow-me/rainbowkit/styles.css";

// Configure chains & providers
const { chains, publicClient, webSocketPublicClient } = getDefaultWallets({
  appName: "DecentraFund",
  projectId:
    process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "YOUR_PROJECT_ID",
  chains: [
    mainnet,
    sepolia,
    polygon,
    arbitrum,
    ...(process.env.NODE_ENV === "development" ? [hardhat] : []),
  ],
});

// Set up wagmi config
const wagmiConfig = createConfig({
  autoConnect: true,
  connectors: chains,
  publicClient,
  webSocketPublicClient,
});

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  // Handle theme preferences here if needed
  useEffect(() => {
    // Example: Load theme preference from localStorage
  }, []);

  return (
    <WagmiConfig config={wagmiConfig}>
      <RainbowKitProvider
        chains={chains}
        theme={lightTheme({
          accentColor: "#3b82f6", // blue-500
          accentColorForeground: "white",
          borderRadius: "medium",
          fontStack: "system",
        })}
      >
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </RainbowKitProvider>
    </WagmiConfig>
  );
}

export default MyApp;
