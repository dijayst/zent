"use client";

import { ArrowRight, CircleDotDashed } from "lucide-react";
import React, { useRef } from "react";
import styles from "./FourthSection.module.css";
import { Separator } from "@radix-ui/react-separator";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function FourthSection() {

  const container = useRef(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".card") as HTMLElement[];
     

      

      const lastCardST = ScrollTrigger.create({
        trigger: cards[cards.length - 1],
        start: "center center",
      });

      // Iterar sobre cada tarjeta
      cards.forEach((card, index) => {
        let scale;
        switch (index) {
          case 0:
            scale = "scale3d(0.85,0.85,1)";
            break;
          case 1:
            scale = "scale3d(0.9,0.9,1)";
            break;
          case 2:
            scale = "scale3d(0.95,0.95,1)";
            break;
          default:
            scale = "scale3d(1,1,1)";
        }
        const scaleDown = gsap.to(card, {
          transform: scale,
        });

        ScrollTrigger.create({
          trigger: card,
          start: "center center",
          end: () => lastCardST.start,
          pin: true,
          pinSpacing: false,
          scrub: 0.5,
          animation: scaleDown,
          toggleActions: "restart none none reverse",
        });
      });
    },
    { scope: container }
  );

  return (
    <div className="bg-grey-f9 py-[4rem] pb-[10rem] px-[2rem] ">
      <div className=" grid grid-cols-2 gap-8">
        <div className="text-5xl font-semibold">
          Zentoro provides expert services to{" "}
        </div>
        <div>
          {services.map((item, index) => {
            return (
              <div
                className={`flex cursor-pointer justify-between items-center text-2xl py-5 border-b border-gray-400 ${styles.list_parent}`}
                key={index + 1}
              >
                <p>{item.service}</p>
                <div className={`${styles.right_arrow}`}>
                  {" "}
                  <ArrowRight />
                </div>
              </div>
            );
          })}
        </div>
      </div>{" "}
      <div ref={container} className="relative  py-[6rem] ">
        {serviceExpanded.map((item, index) => {
          return (
            <div
              style={{ top: `${7.5 + index}em` }}
              key={index + 1}
              className={`card py-[4rem]  sticky  rounded-[3rem] ${
                item.containerClassName
              } mb-[2rem] px-[2rem]`}
            >
              <h1 className="text-5xl font-semibold  ">{item.header}</h1>
              <div
                className={`flex w-full pt-8 justify-between  `}
                key={index + 1}
              >
                <div className="w-[50%]">
                  <h2
                    className={`text-2xl ${
                      index == serviceExpanded.length - 1 && "text-grey-25"
                    } pb-8 font-semibold italic`}
                  >
                    {item.subheading}
                  </h2>
                  <p
                    className={`text-xl opacity-95 ${
                      index == serviceExpanded.length - 1 && "text-grey-25"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
                <Separator
                  orientation="vertical"
                  className={`h-auto mx-4 w-[1px] ${item.borderClass}`}
                />
                <div className="w-[50%] grid gap-[1rem]">
                  {item.keyDetails.map((detail, index) => {
                    return (
                      <div
                        className="flex items-center gap-4 text-xl "
                        key={index + 1}
                      >
                        <CircleDotDashed /> {detail}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FourthSection;

const services = [
  {
    service: "Staffing Services",
    route: "",
  },
  {
    service: "Professional Services",
    route: "",
  },
  {
    service: "Consulting Services",
    route: "",
  },
  {
    service: "Global Recruitment Services",
    route: "",
  },
];

const serviceExpanded = [
  {
    header: "Staffing Services",
    subheading:
      "Empowering your business with the right talent, exactly when you need it.",
    description: `At Zentoro, we connect businesses with top talent for temporary and permanent roles.  
Our staffing services handle sourcing, screening, and hiring, making recruitment fast and easy.  
We manage payroll and compliance, so you can focus on your business.  
Partner with us for flexible, cost-effective workforce solutions.`,
    keyDetails: [
      "Talent Acquisition",
      "Temporary and Permanent Placement",
      "Skill Matching",
      "Compliance",
      "Industry Specialization",
    ],
    containerClassName: "bg-[#251F1F] text-white",
    borderClass: "bg-[#fff3]",
  },
  {
    header: "Professional Services",
    subheading: "Delivering expertise that drives your business forward.",
    description:
      "At Zentoro, our professional services provide specialized solutions tailored to your unique business needs. From project management to process optimization, we offer expert guidance and hands-on support. Let us handle the complexities, so you can achieve your goals efficiently. Partner with us for reliable, results-driven professional services.",
    keyDetails: [
      "Project Management",
      "Process Optimization",
      "Specialized Expertise",
      "Quality Assurance",
      "Business Support",
    ],
    containerClassName: "bg-[#4A797F] text-white",
    borderClass: "bg-[#fff3]",
  },
  {
    header: "Consulting Services",
    subheading: "Insightful guidance for confident business decisions.",
    description:
      "Zentoro’s consulting services empower you with clear strategies and actionable advice. Our experienced consultants work closely with your team to identify challenges, uncover opportunities, and implement effective solutions. Benefit from objective insights and a roadmap to success, all customized for your organization.",
    keyDetails: [
      "Strategic Planning",
      "Business Analysis",
      "Process Improvement",
      "Change Management",
      "Customized Solutions",
    ],
    containerClassName: "bg-[#DAE4FF]",
    borderClass: "bg-[#251f1f33]",
  },
  {
    header: "Global Recruitment Services",
    subheading: "Connecting you with exceptional talent worldwide.",
    description:
      "With Zentoro’s global recruitment services, you gain access to a vast network of professionals across borders. We manage the entire recruitment process, ensuring seamless hiring for international roles. Trust us to find the right candidates, wherever your business grows, and to manage compliance and logistics with expertise.",
    keyDetails: [
      "International Talent Acquisition",
      "Cross-Border Hiring",
      "Global Compliance",
      "Cultural Fit Assessment",
      "End-to-End Recruitment",
    ],
    containerClassName: "bg-[#FFFFFF] ",
    borderClass: "bg-[#251f1f33]",
  },
];
