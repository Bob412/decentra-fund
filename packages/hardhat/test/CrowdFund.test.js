const { expect } = require("chai");
const { ethers } = require("hardhat");
const { time } = require("@nomicfoundation/hardhat-network-helpers");

describe("CrowdFund Contract", function () {
  let CrowdFund;
  let crowdFund;
  let owner;
  let addr1;
  let addr2;
  let addrs;

  const oneEther = ethers.utils.parseEther("1.0");
  const twoEther = ethers.utils.parseEther("2.0");
  const fiveEther = ethers.utils.parseEther("5.0");

  beforeEach(async function () {
    // Get signers
    [owner, addr1, addr2, ...addrs] = await ethers.getSigners();

    // Deploy the contract
    CrowdFund = await ethers.getContractFactory("CrowdFund");
    crowdFund = await CrowdFund.deploy();
    await crowdFund.deployed();
  });

  describe("Deployment", function () {
    it("Should set the right name", async function () {
      expect(await crowdFund.name()).to.equal("DecentraFund");
    });

    it("Should initialize with zero campaigns", async function () {
      expect(await crowdFund.numberOfCampaigns()).to.equal(0);
    });
  });

  describe("Campaign Creation", function () {
    it("Should create a new campaign with correct parameters", async function () {
      const currentTimestamp = await time.latest();
      const deadline = currentTimestamp + 86400; // 1 day from now

      // Create campaign
      await crowdFund.createCampaign(
        "Test Campaign",
        "This is a test campaign description",
        oneEther,
        deadline,
      );

      // Check campaign count
      expect(await crowdFund.numberOfCampaigns()).to.equal(1);

      // Get campaign details
      const campaign = await crowdFund.campaigns(0);

      // Verify campaign details
      expect(campaign.creator).to.equal(owner.address);
      expect(campaign.title).to.equal("Test Campaign");
      expect(campaign.description).to.equal(
        "This is a test campaign description",
      );
      expect(campaign.target).to.equal(oneEther);
      expect(campaign.deadline).to.equal(deadline);
      expect(campaign.amountCollected).to.equal(0);
    });

    it("Should emit CampaignCreated event", async function () {
      const currentTimestamp = await time.latest();
      const deadline = currentTimestamp + 86400; // 1 day from now

      await expect(
        crowdFund.createCampaign(
          "Test Campaign",
          "This is a test campaign description",
          oneEther,
          deadline,
        ),
      )
        .to.emit(crowdFund, "CampaignCreated")
        .withArgs(0, owner.address, "Test Campaign", oneEther);
    });

    it("Should not allow creation with past deadline", async function () {
      const currentTimestamp = await time.latest();
      const pastDeadline = currentTimestamp - 100; // 100 seconds in the past

      await expect(
        crowdFund.createCampaign(
          "Test Campaign",
          "This is a test campaign description",
          oneEther,
          pastDeadline,
        ),
      ).to.be.revertedWith("Deadline must be in the future");
    });

    it("Should not allow zero target amount", async function () {
      const currentTimestamp = await time.latest();
      const deadline = currentTimestamp + 86400; // 1 day from now

      await expect(
        crowdFund.createCampaign(
          "Test Campaign",
          "This is a test campaign description",
          0,
          deadline,
        ),
      ).to.be.revertedWith("Target amount must be greater than 0");
    });
  });

  describe("Campaign Donations", function () {
    let campaignId;
    let deadline;

    beforeEach(async function () {
      const currentTimestamp = await time.latest();
      deadline = currentTimestamp + 86400; // 1 day from now

      // Create a test campaign
      await crowdFund.createCampaign(
        "Test Campaign",
        "This is a test campaign description",
        fiveEther,
        deadline,
      );

      campaignId = 0;
    });

    it("Should allow donating to campaign", async function () {
      // Make a donation
      await crowdFund.connect(addr1).donateToCampaign(campaignId, {
        value: oneEther,
      });

      // Check campaign's collected amount
      const campaign = await crowdFund.campaigns(campaignId);
      expect(campaign.amountCollected).to.equal(oneEther);

      // Check donator was added
      const donators = await crowdFund.getDonators(campaignId);
      expect(donators).to.include(addr1.address);
    });

    it("Should allow multiple donations from different accounts", async function () {
      // First donation
      await crowdFund.connect(addr1).donateToCampaign(campaignId, {
        value: oneEther,
      });

      // Second donation
      await crowdFund.connect(addr2).donateToCampaign(campaignId, {
        value: twoEther,
      });

      // Check campaign's collected amount
      const campaign = await crowdFund.campaigns(campaignId);
      expect(campaign.amountCollected).to.equal(ethers.utils.parseEther("3.0"));

      // Check donators array
      const donators = await crowdFund.getDonators(campaignId);
      expect(donators).to.include(addr1.address);
      expect(donators).to.include(addr2.address);

      // Check donations array
      const donations = await crowdFund.getDonations(campaignId);
      expect(donations.length).to.equal(2);
      expect(donations[0]).to.equal(oneEther);
      expect(donations[1]).to.equal(twoEther);
    });

    it("Should emit DonationMade event", async function () {
      await expect(
        crowdFund.connect(addr1).donateToCampaign(campaignId, {
          value: oneEther,
        }),
      )
        .to.emit(crowdFund, "DonationMade")
        .withArgs(campaignId, addr1.address, oneEther);
    });

    it("Should not allow donations after deadline", async function () {
      // Move time forward past the deadline
      await time.increaseTo(deadline + 1);

      // Attempt to donate
      await expect(
        crowdFund.connect(addr1).donateToCampaign(campaignId, {
          value: oneEther,
        }),
      ).to.be.revertedWith("Campaign has ended");
    });

    it("Should not allow donation with zero amount", async function () {
      await expect(
        crowdFund.connect(addr1).donateToCampaign(campaignId, {
          value: 0,
        }),
      ).to.be.revertedWith("Donation amount must be greater than 0");
    });
  });

  describe("Campaign Management", function () {
    beforeEach(async function () {
      const currentTimestamp = await time.latest();
      const deadline = currentTimestamp + 86400; // 1 day from now

      // Create test campaigns
      await crowdFund.createCampaign(
        "Campaign 1",
        "This is campaign 1",
        twoEther,
        deadline,
      );

      await crowdFund
        .connect(addr1)
        .createCampaign(
          "Campaign 2",
          "This is campaign 2",
          fiveEther,
          deadline,
        );
    });

    it("Should correctly return campaign details", async function () {
      const campaign = await crowdFund.campaigns(0);

      expect(campaign.creator).to.equal(owner.address);
      expect(campaign.title).to.equal("Campaign 1");
      expect(campaign.description).to.equal("This is campaign 1");
      expect(campaign.target).to.equal(twoEther);
      expect(campaign.amountCollected).to.equal(0);
    });

    it("Should correctly return the number of campaigns", async function () {
      expect(await crowdFund.numberOfCampaigns()).to.equal(2);
    });

    it("Should maintain separate state for each campaign", async function () {
      // Donate to first campaign
      await crowdFund.connect(addr2).donateToCampaign(0, {
        value: oneEther,
      });

      // Check first campaign state
      const campaign1 = await crowdFund.campaigns(0);
      expect(campaign1.amountCollected).to.equal(oneEther);

      // Check second campaign state (should be unaffected)
      const campaign2 = await crowdFund.campaigns(1);
      expect(campaign2.amountCollected).to.equal(0);
    });
  });
});
