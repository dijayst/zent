import React from "react";
import { ArrowButton } from "../utils/Button";

function TopNav() {
  const sections = [
    {
      name: "Home",
      route: "/",
    },
    {
      name: "About Us",
      route: "/",
    },
    {
      name: "Industries",
      route: "/",
    },
    {
      name: "Insights",
      route: "/",
    },
    {
      name: "Expertise",
      route: "/",
    },
  ];

  return (
    <div className="w-full fixed top-[2rem]  left-0 px-[2rem]">
      <div className="bg-white py-3 rounded-[2rem] justify-between items-center flex px-6">
        <h1 className="text-black font-semibold">Zentoro</h1>

        <div className="flex gap-5">
          {sections.map((item, index) => {
            return (
              <p
                key={index + 1}
                className="cursor-pointer hover:text-yellow-fa hover:font-semibold"
              >
                {item.name}
              </p>
            );
          })}
        </div>
        <ArrowButton text="Hire Talent"/>
      </div>
    </div>
  );
}

export default TopNav;
