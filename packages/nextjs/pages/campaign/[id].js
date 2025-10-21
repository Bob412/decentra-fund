import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { ethers } from "ethers";
import Layout from "../../components/Layout";
import { getCrowdFundContract } from "../../lib/ethers";

const CampaignDetails = () => {
  const router = useRouter();
  const { id } = router.query;

  const [isLoading, setIsLoading] = useState(true);
  const [campaign, setCampaign] = useState(null);
  const [donationAmount, setDonationAmount] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchCampaignDetails = async () => {
      if (!id) return;

      try {
        setIsLoading(true);
        const contract = await getCrowdFundContract();

        // Fetch campaign data
        const campaignData = await contract.campaigns(id);

        // Transform campaign data
        const parsedCampaign = {
          id: parseInt(id),
          creator: campaignData.creator,
          title: campaignData.title,
          description: campaignData.description,
          target: ethers.utils.formatEther(campaignData.target),
          deadline: new Date(campaignData.deadline.toNumber() * 1000),
          amountCollected: ethers.utils.formatEther(
            campaignData.amountCollected,
          ),
          donators: campaignData.donators,
          donations: campaignData.donations.map((donation) =>
            ethers.utils.formatEther(donation),
          ),
        };

        setCampaign(parsedCampaign);
      } catch (error) {
        console.error("Error fetching campaign:", error);
        alert("Failed to load campaign details.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchCampaignDetails();
  }, [id]);

  const handleDonate = async (e) => {
    e.preventDefault();

    if (!donationAmount || parseFloat(donationAmount) <= 0) {
      alert("Please enter a valid donation amount.");
      return;
    }

    try {
      setIsSubmitting(true);
      const contract = await getCrowdFundContract();

      // Convert donation amount to wei
      const donationInWei = ethers.utils.parseEther(donationAmount);

      // Send donation transaction
      const tx = await contract.donateToCampaign(id, {
        value: donationInWei,
      });

      await tx.wait();

      // Refresh campaign data
      router.reload();
    } catch (error) {
      console.error("Error donating to campaign:", error);
      alert("Failed to donate. See console for details.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <p className="text-xl text-center">Loading campaign details...</p>
        </div>
      </Layout>
    );
  }

  if (!campaign) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <p className="text-xl text-center">Campaign not found</p>
        </div>
      </Layout>
    );
  }

  // Calculate progress percentage
  const targetAmount = parseFloat(campaign.target);
  const collectedAmount = parseFloat(campaign.amountCollected);
  const progressPercentage = (collectedAmount / targetAmount) * 100;

  // Format deadline
  const deadlineFormatted = campaign.deadline.toLocaleDateString();

  // Check if campaign has ended
  const hasEnded = campaign.deadline < new Date();

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">{campaign.title}</h1>

            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span>Raised: {campaign.amountCollected} ETH</span>
                <span>Target: {campaign.target} ETH</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{
                    width: `${progressPercentage > 100 ? 100 : progressPercentage}%`,
                  }}
                />
              </div>
            </div>

            <div className="mb-6">
              <p className="text-gray-700 mb-2">
                <strong>Deadline:</strong> {deadlineFormatted}
                {hasEnded && <span className="text-red-500 ml-2">(Ended)</span>}
              </p>

              <p className="text-gray-700">
                <strong>Creator:</strong> {campaign.creator}
              </p>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-2">Description</h2>
              <p className="text-gray-700 whitespace-pre-wrap">
                {campaign.description}
              </p>
            </div>

            {!hasEnded && (
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-4">Make a Donation</h2>

                <form
                  onSubmit={handleDonate}
                  className="flex items-end space-x-4"
                >
                  <div className="flex-1">
                    <label
                      className="block text-gray-700 mb-2"
                      htmlFor="amount"
                    >
                      Amount (ETH)
                    </label>
                    <input
                      type="number"
                      step="0.001"
                      id="amount"
                      value={donationAmount}
                      onChange={(e) => setDonationAmount(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Processing..." : "Donate"}
                  </button>
                </form>
              </div>
            )}

            <div>
              <h2 className="text-xl font-semibold mb-4">
                Donations ({campaign.donators.length})
              </h2>

              {campaign.donators.length === 0 ? (
                <p className="text-gray-700">
                  No donations yet. Be the first to contribute!
                </p>
              ) : (
                <div className="border rounded-md overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Address
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {campaign.donators.map((donator, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {donator}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {campaign.donations[index]} ETH
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CampaignDetails;
