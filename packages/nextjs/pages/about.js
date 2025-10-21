import React from "react";
import Link from "next/link";
import Head from "next/head";

export default function About() {
  return (
    <>
      <Head>
        <title>About DecentraFund | Decentralized Crowdfunding Platform</title>
      </Head>

      <div className="max-w-4xl mx-auto">
        {/* Page Title */}
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          About DecentraFund
        </h1>

        {/* Mission Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-4">
            DecentraFund is on a mission to revolutionize the crowdfunding
            industry through blockchain technology. We believe in creating a
            transparent, trustless, and accessible funding platform where
            creators can bring their ideas to life and supporters can contribute
            to projects they believe in, without intermediaries or excessive
            fees.
          </p>
          <p className="text-gray-700">
            By leveraging the power of smart contracts on the Ethereum
            blockchain, we've created a platform where the rules are clear,
            funds are secure, and every transaction is verifiable. Our goal is
            to democratize access to funding and build a global community of
            creators and supporters.
          </p>
        </section>

        {/* How It Works Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            How DecentraFund Works
          </h2>

          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              For Project Creators
            </h3>
            <ol className="list-decimal pl-5 space-y-3">
              <li className="text-gray-700">
                <span className="font-medium">Create a Campaign:</span> Connect
                your wallet, set your funding goal, deadline, and describe your
                project.
              </li>
              <li className="text-gray-700">
                <span className="font-medium">Share Your Campaign:</span> Once
                published on the blockchain, share your campaign link with your
                network.
              </li>
              <li className="text-gray-700">
                <span className="font-medium">Receive Funding:</span> If your
                campaign reaches its goal, you can withdraw the full amount to
                fund your project.
              </li>
              <li className="text-gray-700">
                <span className="font-medium">All-or-Nothing Model:</span> If
                the campaign doesn't reach its goal by the deadline,
                contributors can claim refunds.
              </li>
            </ol>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              For Contributors
            </h3>
            <ol className="list-decimal pl-5 space-y-3">
              <li className="text-gray-700">
                <span className="font-medium">Browse Campaigns:</span> Explore a
                variety of projects seeking funding.
              </li>
              <li className="text-gray-700">
                <span className="font-medium">Make a Contribution:</span>{" "}
                Connect your wallet and contribute ETH to campaigns you want to
                support.
              </li>
              <li className="text-gray-700">
                <span className="font-medium">Track Progress:</span> Follow the
                campaign's funding progress in real-time.
              </li>
              <li className="text-gray-700">
                <span className="font-medium">Safe Contributions:</span> If a
                campaign doesn't reach its goal, you can get a full refund of
                your contribution.
              </li>
            </ol>
          </div>
        </section>

        {/* Blockchain Technology Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Powered by Blockchain Technology
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Transparency
              </h3>
              <p className="text-gray-700">
                Every transaction, campaign creation, contribution, and
                withdrawal is recorded on the Ethereum blockchain. This creates
                an immutable audit trail that anyone can verify, ensuring
                complete transparency in the funding process.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Security</h3>
              <p className="text-gray-700">
                Smart contracts automatically enforce the rules of each
                campaign. Funds are held securely in the contract until either
                the creator can withdraw (if successful) or contributors can
                claim refunds (if unsuccessful).
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                No Intermediaries
              </h3>
              <p className="text-gray-700">
                By removing traditional middlemen, DecentraFund eliminates
                unnecessary fees and bureaucracy. Creators and contributors
                interact directly through our smart contracts.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Global Access
              </h3>
              <p className="text-gray-700">
                Anyone with an internet connection and an Ethereum wallet can
                create or support campaigns, regardless of geographic location
                or traditional financial access.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Team</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl">
                JD
              </div>
              <h3 className="text-xl font-bold text-gray-800">Jane Doe</h3>
              <p className="text-gray-600">Founder & CEO</p>
              <p className="text-gray-700 mt-3">
                Blockchain enthusiast with 10+ years experience in fintech and
                crowdfunding platforms.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl">
                JS
              </div>
              <h3 className="text-xl font-bold text-gray-800">John Smith</h3>
              <p className="text-gray-600">CTO</p>
              <p className="text-gray-700 mt-3">
                Smart contract expert and full-stack developer with a background
                in distributed systems.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-xl">
                AL
              </div>
              <h3 className="text-xl font-bold text-gray-800">Alice Lee</h3>
              <p className="text-gray-600">Community Manager</p>
              <p className="text-gray-700 mt-3">
                Community builder with expertise in DeFi ecosystems and creator
                economies.
              </p>
            </div>
          </div>
        </section>

        {/* Get Started CTA */}
        <section className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="mb-6 max-w-2xl mx-auto">
            Whether you have a project that needs funding or you want to support
            innovative ideas, DecentraFund provides a secure and transparent
            platform for your crowdfunding needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/create"
              className="bg-white text-blue-600 hover:bg-blue-50 font-bold py-3 px-6 rounded-lg transition"
            >
              Create a Campaign
            </Link>
            <Link
              href="/"
              className="bg-transparent hover:bg-blue-700 border border-white text-white font-bold py-3 px-6 rounded-lg transition"
            >
              Browse Campaigns
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
