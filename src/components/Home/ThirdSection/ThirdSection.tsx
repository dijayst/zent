import { ArrowButton } from "@/components/utils/Button";
import React from "react";


function ThirdSection() {
  const allIndustries = [
    "Technology",
    "Financial Services",
    "Health Care",
    "Telecom",
    "Customer Services",
    "Human Resources(HR)",
  ];

  return (
    <div className="px-6  pb-[4rem] bg-grey-f9 ">
      <div className="bg-white  px-[3rem] py-[4rem] rounded-[4rem]">
        <h1 className="text-5xl text-center font-bold ">Industries </h1>

        <div className="grid grid-cols-2 mt-[2rem] gap-[4rem]">
          {allIndustries.map((item, index) => {
            return (
              <div
                key={index + 1}
                className="border-b flex gap-[2rem] py-[2rem] items-center text-4xl border-gray-200"
              >
                <h1 className="text-5xl text-gray-700">0{index + 1}</h1>
                <h1>{item}</h1>
              </div>
            );
          })}
        </div>
        <div className="flex justify-center py-[2rem]">
          <ArrowButton text="See all " />
        </div>
      </div>
    </div>
  );
}

export default ThirdSection;
