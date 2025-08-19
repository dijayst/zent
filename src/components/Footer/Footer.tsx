import React from "react";
import { Facebook, Instagram, LinkedIn } from "../utils/icons/SocialMediaIcons";

function Footer() {
  return (
    <div className="bg-grey-f9 p-[2rem]">
      {" "}
      <div className="grid grid-cols-3">
        <p className="text-xl font-medium">© Zentoro 2025. All rights reserved.</p>
        <div className="flex justify-center items-center gap-5">
          <Facebook />
          <Instagram />
          <LinkedIn />
        </div>
        <p className="text-end text-xl font-medium">info@zentoro.com</p>
      </div>
    </div>
  );
}

export default Footer;
