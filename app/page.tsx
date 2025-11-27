import AirSection from "@/components/home/air";
import AirPodsSection from "@/components/home/airPods";
import HeroSection from "@/components/home/hero";
import IpadAirSection from "@/components/home/ipadAir";
import IpadBroSection from "@/components/home/ipadbro";
import MacBroAir from "@/components/home/macBroAir";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AirSection />
      <IpadAirSection />
      <AirPodsSection />
      <IpadBroSection />
      <MacBroAir />
    </div>
  );
}
