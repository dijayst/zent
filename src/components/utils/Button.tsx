import { ArrowRight } from "lucide-react";
import React from "react";
import styles from "./Utils.module.css"

export function ArrowButton({text}:{text:string}) {
  return (
    <button
      className={`${styles.ArrowButton}  cursor-pointer overflow-hidden bg-black text-white  px-6 py-3 rounded-[2rem]`}
    >
      <div className={`flex relative z-[10] cursor-pointer items-center gap-3`}>
        <span>{text}</span>
        <ArrowRight />
      </div>
    </button>
  );
}
export function WhiteButton({ text }: { text: string }) {
  return (
    <button
      className={`cursor-pointer overflow-hidden bg-white text-black  px-6 py-3 rounded-[2rem]`}
    >
      <div className={`flex relative z-[10] cursor-pointer items-center gap-3`}>
        <span>{text}</span>
        <ArrowRight />
      </div>
    </button>
  );
}