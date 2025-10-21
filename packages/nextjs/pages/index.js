import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ethers } from "ethers";
import Layout from "../components/Layout";
import CampaignCard from "../components/CampaignCard";
import { getCrowdFundContract } from "../lib/ethers";

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [campaigns, setCampaigns] = useState([]);

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        setIsLoading(true);
        const contract = await getCrowdFundContract();

        // Get number of campaigns
        const numberOfCampaigns = await contract.numberOfCampaigns();
        const numberOfCampaignsInt = parseInt(numberOfCampaigns.toString());

        // Fetch all campaigns
        const campaignsData = [];

        for (let i = 0; i < numberOfCampaignsInt; i++) {
          const campaign = await contract.campaigns(i);

          // Transform campaign data
          const parsedCampaign = {
            id: i,
            creator: campaign.creator,
            title: campaign.title,
            description: campaign.description,
            target: ethers.utils.formatEther(campaign.target),
            deadline: new Date(campaign.deadline.toNumber() * 1000),
            amountCollected: ethers.utils.formatEther(campaign.amountCollected),
            donators: campaign.donators,
            donations: campaign.donations.map((donation) =>
              ethers.utils.formatEther(donation),
            ),
          };

          campaignsData.push(parsedCampaign);
        }

        setCampaigns(campaignsData);
      } catch (error) {
        console.error("Error fetching campaigns:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCampaigns();
  }, []);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Active Campaigns</h1>
          <Link href="/create">
            <a className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md">
              Create Campaign
            </a>
          </Link>
        </div>

        {isLoading ? (
          <div className="text-center py-10">
            <p className="text-xl">Loading campaigns...</p>
          </div>
        ) : campaigns.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-xl">No campaigns found</p>
            <p className="mt-2">Be the first to create one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Home;
