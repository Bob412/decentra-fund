import React from "react";
import Link from "next/link";
import { ethers } from "ethers";
import { formatAddress } from "../lib/ethers";

const CampaignCard = ({ campaign }) => {
  // Calculate progress percentage
  const targetAmount = parseFloat(campaign.target);
  const collectedAmount = parseFloat(campaign.amountCollected);
  const progressPercentage = (collectedAmount / targetAmount) * 100;

  // Format deadline
  const deadlineFormatted = campaign.deadline.toLocaleDateString();

  // Check if campaign has ended
  const hasEnded = campaign.deadline < new Date();

  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md transition-shadow hover:shadow-lg">
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-xl font-semibold">
            <Link href={`/campaign/${campaign.id}`}>
              <a className="hover:text-blue-600 transition-colors">
                {campaign.title}
              </a>
            </Link>
          </h2>
        </div>

        <p className="text-gray-500 text-sm mb-4">
          by {formatAddress(campaign.creator)}
        </p>

        <p className="text-gray-700 mb-4 h-20 overflow-hidden">
          {campaign.description.substring(0, 100)}
          {campaign.description.length > 100 ? "..." : ""}
        </p>

        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span>
              {campaign.amountCollected} / {campaign.target} ETH
            </span>
            <span>{progressPercentage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{
                width: `${progressPercentage > 100 ? 100 : progressPercentage}%`,
              }}
            />
          </div>
        </div>

        <div className="flex justify-between items-center text-sm">
          <div>
            <span
              className={`${
                hasEnded
                  ? "bg-red-100 text-red-800"
                  : "bg-green-100 text-green-800"
              } px-2 py-1 rounded-full font-medium`}
            >
              {hasEnded ? "Ended" : "Active"}
            </span>
          </div>
          <div className="text-gray-500">Ends {deadlineFormatted}</div>
        </div>
      </div>

      <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
        <span className="text-sm text-gray-500">
          {campaign.donators.length} donation
          {campaign.donators.length !== 1 ? "s" : ""}
        </span>
        <Link href={`/campaign/${campaign.id}`}>
          <a className="text-blue-500 hover:text-blue-700 font-medium text-sm">
            View Details →
          </a>
        </Link>
      </div>
    </div>
  );
};

export default CampaignCard;
