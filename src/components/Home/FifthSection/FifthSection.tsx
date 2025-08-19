import Particles from "@/components/utils/background/Particles";
import { WhiteButton } from "@/components/utils/Button";
import React from "react";

function FifthSection() {
  return (
    <div className="bg-grey-f9 px-[2rem] pb-[5rem]">
      <div className="bg-grey-25 relative rounded-[3rem]">
        <div style={{ width: "100%", height: "500px", position: "relative" }}>
          {" "}
          <Particles
            className={""}
            particleColors={["#ffffff", "#ffffff"]}
            particleCount={200}
            particleSpread={10}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover={true}
            alphaParticles={false}
            disableRotation={false}
          />
        </div>{" "}
        <div className="absolute flex items-center flex-col gap-[2rem] top-[50%] left-[50%] transform translate-x-[-50%] translate-y-[-50%]">
          <h1 className="text-7xl font-medium text-white">Get in touch with us</h1>

          <WhiteButton text="Contact us" />
        </div>
      </div>
    </div>
  );
}

export default FifthSection;
