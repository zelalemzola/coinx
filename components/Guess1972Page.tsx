import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Guess1972Page({ onNext }: { onNext: () => void }) {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white">
      {/* Header */}
      <div className="absolute top-6 flex items-center gap-2">
        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-bold">C</span>
        </div>
        <span className="text-white font-semibold">CoinX</span>
      </div>

      {/* Main content */}
      <div className="text-center px-6 max-w-lg">
        <h1 className="text-2xl font-bold mb-4">
          💰 Your Turn to Guess! 💰
          <br />
          Could this 1972 Eisenhower Dollar
          <br />
          be worth a $12,000 payday?
        </h1>

        {/* Coin image */}
        <div className="mb-8">
          <Image
            src="/eisenhower-dollar.png"
            alt="1972 Eisenhower Dollar"
            width={200}
            height={200}
            className="mx-auto"
          />
        </div>

        {/* Answer options */}
        <div className="space-y-4">
          <Button
            onClick={onNext}
            className="w-full max-w-md bg-green-600 hover:bg-green-700 text-white py-4 rounded-full text-lg font-semibold"
          >
            ✅ True
          </Button>

          <Button
            onClick={onNext}
            variant="outline"
            className="w-full max-w-md bg-transparent border-red-500 text-red-400 hover:bg-red-900/20 py-4 rounded-full text-lg font-semibold"
          >
            ❌ False
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 text-xs opacity-60 text-center px-4">
        <p>CoinX is a AI rights reserved. By continuing, you agree to our</p>
        <p>Terms & Conditions • Privacy Policy • Subscription Policy</p>
        <p>
          Also you agree to our use of third-party services from Apple Store
        </p>
      </div>
    </div>
  );
}
