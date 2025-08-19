import { ArrowRight } from "lucide-react";
import React from "react";

function SecondSection() {
  return (
    <div className="px-[2rem] flex bg-grey-f9 py-[8rem]">
      <div className="w-[50%]">
        <h1 className="text-5xl font-medium">About Us</h1>
      </div>
      <div className="w-[50%]">
        <p className="text-4xl pr-[2rem]">
          Our people, clients, and consultants matter to us more than anything.
          We are driven by a culture of purpose, shared values, and growth. See
          who we are and how we roll. It’s pretty unique.
        </p>
        <div className="flex text-xl w-fit hover:text-yellow-fa items-center gap-3 pt-[2rem]  cursor-pointer ">
          <p>Explore more</p>
          <ArrowRight />
        </div>
      </div>
    </div>
  );
}

export default SecondSection;
