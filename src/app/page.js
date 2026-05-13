"use client"
import Image from "next/image";
import StepOne from "@/components/StepOne";
import StepTwo from "@/components/StepTwo";
import StepThree from "@/components/StepThree";
import { useState } from "react";

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);


  const StepComponent = [StepOne, StepTwo, StepThree][currentStep]
  const handleOnClick = () => setCurrentStep(currentStep + 1)


  return (
    <div className="flex items-center justify-center h-screen">
      <div className="w-[480px] h-[655px] p-8 rounded-lg bg-white flex flex-col justify-between">
        <div className="flex flex-col gap-2"> 
          <Image src={"/Logo.svg"} width={60} height={60} alt="Pinecone logo" />
          <h4 className="text-[#202124] text-[26px] font-semibold leading-normal tracking-[-0.78px]">
            Join Us! 😎
          </h4>
          <p className="text-[#8E8E8E] text-[18px] font-normal leading-normal">
          Please provide all current information accurately.
          </p>
           {/* <StepOne /> */}
           <StepComponent />
          </div>
        <div>
          <button onClick={handleOnClick} className="py-3 px-2.5 rounded-md bg-[#121316] w-full" type="button">Continue
            1/3 `{">"}
          </button>
        </div>
      </div>
    </div>  );
}
