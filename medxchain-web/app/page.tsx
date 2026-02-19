import { Hero } from "@/components/sections/Hero";
import { Metrics } from "@/components/sections/Metrics";
import { FederatedTraining } from "@/components/sections/FederatedTraining";
import { PrivacyPanel } from "@/components/sections/PrivacyPanel";
import { BlockchainExplorer } from "@/components/sections/BlockchainExplorer";
import { Architecture } from "@/components/sections/Architecture";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <Metrics />
      <FederatedTraining />
      <PrivacyPanel />
      <BlockchainExplorer />
      <Architecture />
    </main>
  );
}
