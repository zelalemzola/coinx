import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function GetStartedPage({ onNext }: { onNext: () => void }) {
  return (
    <div className=" bg-gray-900 flex flex-col items-center justify-center text-white relative py-6 space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-bold">C</span>
        </div>
        <span className="text-white font-semibold">CoinX</span>
      </div>

      {/* Main content */}
      <div className="text-center px-6 max-w-md">
        {/* Person image */}
        <div className="mb-8">
          <Image
            src="/are-you-ready.png"
            alt="Person with coin"
            width={300}
            height={300}
            className="rounded-lg mx-auto"
          />
        </div>

        <h1 className="text-3xl font-bold mb-2">
          Are you ready to
          <br />
          become rich with CoinX? 💰
        </h1>

        <p className="text-gray-300 mb-8">
          Scan, Identify, and Profit from Your
          <br />
          Coins – Start Now!
        </p>

        {/* CTA Button */}
        <Button
          onClick={onNext}
          className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-3 rounded-full text-lg font-semibold w-full max-w-xs mb-4"
        >
          Get Started
        </Button>
      </div>

      {/* Footer */}
      <div className=" text-xs opacity-60 text-center px-4">
        <p>CoinX is a AI rights reserved. By continuing, you agree to our</p>
        <p>Terms & Conditions • Privacy Policy • Subscription Policy</p>
        <p>
          Also you agree to our use of third-party services from Apple Store
        </p>
      </div>
    </div>
  );
}
