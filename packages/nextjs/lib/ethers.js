import { ethers } from "ethers";
import CrowdFundABI from "../../hardhat/artifacts/contracts/CrowdFund.sol/CrowdFund.json";

// Contract address - update this with your deployed contract address
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

/**
 * Get Ethereum provider
 * @returns {ethers.providers.Web3Provider} Ethereum provider
 */
export const getProvider = () => {
  // Check if window is defined (browser) and ethereum is available
  if (typeof window !== "undefined" && window.ethereum) {
    return new ethers.providers.Web3Provider(window.ethereum);
  }
  throw new Error("Ethereum provider not found. Please install MetaMask.");
};

/**
 * Get signer for transactions
 * @returns {ethers.Signer} Ethereum signer
 */
export const getSigner = async () => {
  const provider = getProvider();
  // Request account access
  await provider.send("eth_requestAccounts", []);
  return provider.getSigner();
};

/**
 * Get CrowdFund contract instance
 * @returns {ethers.Contract} CrowdFund contract instance
 */
export const getCrowdFundContract = async () => {
  const signer = await getSigner();
  return new ethers.Contract(CONTRACT_ADDRESS, CrowdFundABI.abi, signer);
};

/**
 * Get CrowdFund contract instance (read-only)
 * @returns {ethers.Contract} Read-only CrowdFund contract instance
 */
export const getCrowdFundContractReadOnly = () => {
  const provider = getProvider();
  return new ethers.Contract(CONTRACT_ADDRESS, CrowdFundABI.abi, provider);
};

/**
 * Format wallet address for display (0x1234...5678)
 * @param {string} address - Full wallet address
 * @returns {string} Formatted address
 */
export const formatAddress = (address) => {
  if (!address) return "";
  return `${address.substring(0, 6)}...${address.substring(
    address.length - 4,
  )}`;
};

/**
 * Check if wallet is connected
 * @returns {Promise<boolean>} True if wallet is connected
 */
export const isWalletConnected = async () => {
  try {
    const provider = getProvider();
    const accounts = await provider.listAccounts();
    return accounts.length > 0;
  } catch (error) {
    return false;
  }
};

/**
 * Connect wallet
 * @returns {Promise<string>} Connected wallet address
 */
export const connectWallet = async () => {
  try {
    const provider = getProvider();
    await provider.send("eth_requestAccounts", []);
    const signer = provider.getSigner();
    return await signer.getAddress();
  } catch (error) {
    console.error("Error connecting wallet:", error);
    throw error;
  }
};

/**
 * Convert wei to ETH
 * @param {string|BigNumber} wei - Amount in wei
 * @returns {string} Amount in ETH
 */
export const weiToEth = (wei) => {
  return ethers.utils.formatEther(wei);
};

/**
 * Convert ETH to wei
 * @param {string|number} eth - Amount in ETH
 * @returns {BigNumber} Amount in wei
 */
export const ethToWei = (eth) => {
  return ethers.utils.parseEther(eth.toString());
};

/**
 * Update contract address
 * @param {string} address - New contract address
 */
export const updateContractAddress = (address) => {
  // This is a utility function that can be used if you need to
  // update the contract address dynamically (e.g. after deployment)
  // Note: This will only affect future contract instances
  // and won't affect already created instances
  if (ethers.utils.isAddress(address)) {
    CONTRACT_ADDRESS = address;
  } else {
    throw new Error("Invalid Ethereum address");
  }
};
