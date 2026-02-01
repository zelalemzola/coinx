"use client";

import { useState } from "react";
import LandingPage from "@/components/LandingPage";
import GetStartedPage from "@/components/GetStartedPage";
import CheckValuePage from "@/components/CheckValuePage";
import CoinsWorthPage from "@/components/CoinsWorthPage";
import TrustPage from "@/components/TrustPage";
import SellingPage from "@/components/SellingPage";
import ValuablePage from "@/components/ValuablePage";
import IdentifyPage from "@/components/IdentifyPage";
import ScanningPage from "@/components/ScanningPage";
import GuessPage from "@/components/GuessPage";
import Guess1972Page from "@/components/Guess1972Page";
import Guess1974Page from "@/components/Guess1974Page";
import SecureMarketplacePage from "@/components/SecureMarketplacePage";
import TenThousandPage from "@/components/TenThousandPage";
import TestimonialPage from "@/components/TestimonialPage";
import OneAppPage from "@/components/OneAppPage";
import LoadingPage from "@/components/LoadingPage";
import CreateAccountPage from "@/components/CreateAccountPage";
import FinalPage from "@/components/FinalPage";

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((prev) => prev + 1);
  };

  const steps = [
    <LandingPage key="landing" onNext={nextStep} />,
    <GetStartedPage key="getstarted" onNext={nextStep} />,
    <CheckValuePage key="checkvalue" onNext={nextStep} />,
    <CoinsWorthPage key="coinsworth" onNext={nextStep} />,
    <TrustPage key="trust" onNext={nextStep} />,
    <SellingPage key="selling" onNext={nextStep} />,
    <ValuablePage key="valuable" onNext={nextStep} />,
    <IdentifyPage key="identify" onNext={nextStep} />,
    <ScanningPage key="scanning" onNext={nextStep} />,
    <GuessPage key="guess" onNext={nextStep} />,
    <Guess1972Page key="guess1972" onNext={nextStep} />,
    <Guess1974Page key="guess1974" onNext={nextStep} />,
    <SecureMarketplacePage key="securemarketplace" onNext={nextStep} />,
    <TenThousandPage key="tenthousand" onNext={nextStep} />,
    <TestimonialPage key="testimonial" onNext={nextStep} />,
    <OneAppPage key="oneapp" onNext={nextStep} />,
    <LoadingPage key="loading" onNext={nextStep} />,
    <CreateAccountPage key="createaccount" onNext={nextStep} />,
    <FinalPage key="final" onNext={nextStep} />,
  ];

  return <div className="min-h-screen">{steps[currentStep] || steps[0]}</div>;
}
