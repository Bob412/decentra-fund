// SPDX-License-Identifier: MIT
const { ethers, run, network } = require("hardhat");
require("dotenv").config();

async function main() {
  console.log("Deploying CrowdFund contract...");

  // Get the contract factory
  const CrowdFundFactory = await ethers.getContractFactory("CrowdFund");

  // Deploy the contract
  const crowdFund = await CrowdFundFactory.deploy();

  // Wait for deployment to complete
  await crowdFund.deployed();

  console.log(`CrowdFund deployed to: ${crowdFund.address}`);

  // Wait for a few block confirmations to ensure the contract is mined
  console.log("Waiting for block confirmations...");
  await crowdFund.deployTransaction.wait(5);

  // Verify the contract on Etherscan if we're on a supported network
  // and have an API key configured
  if (process.env.ETHERSCAN_API_KEY) {
    await verifyContract(crowdFund.address);
  } else {
    console.log("Skipping contract verification: ETHERSCAN_API_KEY not found");
  }

  // Save the contract address and ABI to be used by frontend
  await saveContractData(crowdFund);

  console.log("Deployment complete!");
}

async function verifyContract(contractAddress) {
  console.log("Verifying contract on Etherscan...");

  try {
    // Networks where verification is possible
    const supportedNetworks = [
      "mainnet",
      "goerli",
      "sepolia",
      "polygon",
      "polygonMumbai",
    ];

    if (
      !supportedNetworks.includes(network.name) &&
      network.name !== "hardhat"
    ) {
      console.log(`Verification not supported on ${network.name} network`);
      return;
    }

    if (network.name === "hardhat") {
      console.log("Cannot verify contracts deployed to hardhat local network");
      return;
    }

    await run("verify:verify", {
      address: contractAddress,
      constructorArguments: [],
    });

    console.log("Contract verified successfully!");
  } catch (error) {
    if (error.message.includes("already verified")) {
      console.log("Contract already verified!");
    } else {
      console.error("Error verifying contract:", error);
    }
  }
}

async function saveContractData(contract) {
  const fs = require("fs");
  const path = require("path");

  // Create contract data to be used by frontend
  const contractData = {
    address: contract.address,
    abi: JSON.parse(contract.interface.format("json")),
  };

  // Paths for saving the data
  const nextjsDir = path.join(__dirname, "../../nextjs");
  const contractsDir = path.join(nextjsDir, "contracts");

  // Ensure directories exist
  if (!fs.existsSync(contractsDir)) {
    fs.mkdirSync(contractsDir, { recursive: true });
  }

  // Write contract address and ABI to file
  const filePath = path.join(contractsDir, "CrowdFund.json");
  fs.writeFileSync(filePath, JSON.stringify(contractData, null, 2));

  console.log(`Contract data saved to: ${filePath}`);
}

// Execute the deployment
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Error during deployment:", error);
    process.exit(1);
  });
