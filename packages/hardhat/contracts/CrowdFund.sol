// SPDX-License-Identifier: MIT
pragma solidity ^0.8.9;

/**
 * @title CrowdFund
 * @dev A crowdfunding smart contract that allows users to create campaigns and receive donations
 */
contract CrowdFund {
    // Contract name
    string public name = "DecentraFund";

    // Campaign struct to store campaign details
    struct Campaign {
        address creator;
        string title;
        string description;
        uint256 target;
        uint256 deadline;
        uint256 amountCollected;
        address[] donators;
        uint256[] donations;
    }

    // Mapping from campaign ID to Campaign struct
    mapping(uint256 => Campaign) public campaigns;

    // Number of campaigns created
    uint256 public numberOfCampaigns = 0;

    // Events
    event CampaignCreated(uint256 id, address indexed creator, string title, uint256 target);
    event DonationMade(uint256 indexed campaignId, address indexed donor, uint256 amount);

    /**
     * @dev Creates a new campaign
     * @param _title Campaign title
     * @param _description Campaign description
     * @param _target Target amount to collect in wei
     * @param _deadline Campaign deadline timestamp
     * @return Campaign ID
     */
    function createCampaign(
        string memory _title,
        string memory _description,
        uint256 _target,
        uint256 _deadline
    ) public returns (uint256) {
        // Validate inputs
        require(_target > 0, "Target amount must be greater than 0");
        require(_deadline > block.timestamp, "Deadline must be in the future");

        Campaign storage campaign = campaigns[numberOfCampaigns];

        campaign.creator = msg.sender;
        campaign.title = _title;
        campaign.description = _description;
        campaign.target = _target;
        campaign.deadline = _deadline;
        campaign.amountCollected = 0;

        // Increment campaign counter
        numberOfCampaigns++;

        // Emit event
        emit CampaignCreated(numberOfCampaigns - 1, msg.sender, _title, _target);

        return numberOfCampaigns - 1;
    }

    /**
     * @dev Donate to a campaign
     * @param _id Campaign ID
     */
    function donateToCampaign(uint256 _id) public payable {
        // Validate campaign ID
        require(_id < numberOfCampaigns, "Invalid campaign ID");

        // Get campaign
        Campaign storage campaign = campaigns[_id];

        // Check if campaign has ended
        require(block.timestamp <= campaign.deadline, "Campaign has ended");

        // Check donation amount
        require(msg.value > 0, "Donation amount must be greater than 0");

        // Add donation
        campaign.donators.push(msg.sender);
        campaign.donations.push(msg.value);

        // Update campaign collected amount
        campaign.amountCollected += msg.value;

        // Emit event
        emit DonationMade(_id, msg.sender, msg.value);
    }

    /**
     * @dev Get donators of a campaign
     * @param _id Campaign ID
     * @return Array of donator addresses
     */
    function getDonators(uint256 _id) public view returns (address[] memory) {
        require(_id < numberOfCampaigns, "Invalid campaign ID");
        return campaigns[_id].donators;
    }

    /**
     * @dev Get donations of a campaign
     * @param _id Campaign ID
     * @return Array of donation amounts
     */
    function getDonations(uint256 _id) public view returns (uint256[] memory) {
        require(_id < numberOfCampaigns, "Invalid campaign ID");
        return campaigns[_id].donations;
    }

    /**
     * @dev Get all campaigns
     * @return Array of all campaigns
     */
    function getCampaigns() public view returns (Campaign[] memory) {
        Campaign[] memory allCampaigns = new Campaign[](numberOfCampaigns);

        for (uint256 i = 0; i < numberOfCampaigns; i++) {
            Campaign storage item = campaigns[i];
            allCampaigns[i] = item;
        }

        return allCampaigns;
    }

    /**
     * @dev Check if a campaign is active (deadline not reached)
     * @param _id Campaign ID
     * @return True if campaign is active, false otherwise
     */
    function isCampaignActive(uint256 _id) public view returns (bool) {
        require(_id < numberOfCampaigns, "Invalid campaign ID");
        return block.timestamp <= campaigns[_id].deadline;
    }

    /**
     * @dev Check if a campaign has reached its target
     * @param _id Campaign ID
     * @return True if target reached, false otherwise
     */
    function isTargetReached(uint256 _id) public view returns (bool) {
        require(_id < numberOfCampaigns, "Invalid campaign ID");
        return campaigns[_id].amountCollected >= campaigns[_id].target;
    }
}
