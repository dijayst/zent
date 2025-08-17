import FirstSection from "@/components/FirstSection/FirstSection";
import SecondSection from "@/components/SecondSection/SecondSection";
import ThirdSection from "@/components/ThirdSection/ThirdSection";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <FirstSection />
      <SecondSection />
      <ThirdSection/>
    </div>
  );
}
