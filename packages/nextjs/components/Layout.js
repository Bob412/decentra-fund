import React, { useState, useEffect } from "react";
import Link from "next/link";
import Head from "next/head";
import { connectWallet, isWalletConnected, formatAddress } from "../lib/ethers";

const Layout = ({ children }) => {
  const [address, setAddress] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkWalletConnection = async () => {
      try {
        setIsLoading(true);
        const connected = await isWalletConnected();

        if (connected) {
          const provider = new ethers.providers.Web3Provider(window.ethereum);
          const signer = provider.getSigner();
          const walletAddress = await signer.getAddress();
          setAddress(walletAddress);
        }
      } catch (error) {
        console.error("Failed to check wallet connection:", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkWalletConnection();
  }, []);

  const handleConnect = async () => {
    try {
      const walletAddress = await connectWallet();
      setAddress(walletAddress);
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    }
  };

  return (
    <>
      <Head>
        <title>DecentraFund</title>
        <meta
          name="description"
          content="Decentralized crowdfunding platform"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              <Link href="/">
                <a className="font-bold text-2xl text-blue-600">DecentraFund</a>
              </Link>

              <nav className="hidden md:flex space-x-6 items-center">
                <Link href="/">
                  <a className="text-gray-700 hover:text-blue-600">Home</a>
                </Link>
                <Link href="/create">
                  <a className="text-gray-700 hover:text-blue-600">
                    Create Campaign
                  </a>
                </Link>
              </nav>

              {isLoading ? (
                <span className="text-sm text-gray-500">Loading wallet...</span>
              ) : address ? (
                <div className="text-sm px-4 py-2 bg-gray-100 rounded-full">
                  {formatAddress(address)}
                </div>
              ) : (
                <button
                  onClick={handleConnect}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
                >
                  Connect Wallet
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-grow">{children}</main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 py-6">
          <div className="container mx-auto px-4">
            <div className="text-center text-gray-500 text-sm">
              <p>
                © {new Date().getFullYear()} DecentraFund. All rights reserved.
              </p>
              <p className="mt-1">
                A decentralized crowdfunding platform on Ethereum
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Layout;
