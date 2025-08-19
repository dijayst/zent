import React from "react";
import styles from "./FirstSection.module.css";
import { ArrowDown } from "lucide-react";
function FirstSection() {
  return (
    <div className="h-[100vh] min-h-[50rem] bg-grey-f9 p-3 ">
      <div className="rounded-[4rem] h-full overflow-hidden ">
        <div className="h-[80%] flex  w-full justify-between items-center bg-yellow-fa">
          <h1 className="text-black w-full text-7xl font-medium text-center">
            Integrity. Empowerment. Agility.
          </h1>
        </div>
        <div className={`h-[20%] flex justify-between items-center w-full bg-white p-8 ${styles.white_container}`}>
          <p className="w-[60%] font-semibold text-xl">
            Zentoro is an international professional services and staffing company
            dedicated to the belief that good people should be easy to find.
            Whether you need talent or transformation, let’s grow together.
          </p>
          <div className="w-[3rem] cursor-pointer h-[3rem] border-dashed border grid place-items-center rounded-[50%]">
            <ArrowDown className="animate-bounce"/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FirstSection;
