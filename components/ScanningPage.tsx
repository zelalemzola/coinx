import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function ScanningPage({ onNext }: { onNext: () => void }) {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white py-6 pt-20">
      {/* Header */}
      <div className="absolute top-6 flex items-center gap-2">
        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-bold">C</span>
        </div>
        <span className="text-white font-semibold">CoinX</span>
      </div>

      {/* Main content */}
      <div className="text-center px-6 max-w-lg">
        <h1 className="text-xl md:text-3xl font-bold mb-8">
          Right now, 43,598 users are scanning their coins – join them!
        </h1>

        {/* Phone mockup with scanning interface */}
        <div className="relative mx-auto mb-8 -mt-35">
          <Image
            src="/43958-users-are-scanning-their-coins.png"
            alt="Phone scanning interface"
            width={250}
            height={350}
            className="mx-auto"
          />
        </div>

        {/* Continue Button */}
        <Button
          onClick={onNext}
          className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-3 rounded-full text-lg font-semibold w-full max-w-xs mb-10"
        >
          CONTINUE
        </Button>
      </div>

      {/* Footer */}
      <div className="text-xs opacity-60 text-center px-4">
        <p>CoinX is a AI rights reserved. By continuing, you agree to our</p>
        <p>Terms & Conditions • Privacy Policy • Subscription Policy</p>
        <p>
          Also you agree to our use of third-party services from Apple Store
        </p>
      </div>
    </div>
  );
}
