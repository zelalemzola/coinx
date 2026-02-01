import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function TrustPage({ onNext }: { onNext: () => void }) {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-white bg-gray-900  py-6">
      {/* Header */}
      <div className="absolute top-6 flex items-center gap-2">
        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-bold">C</span>
        </div>
        <span className="text-white font-semibold">CoinX</span>
      </div>

      <div className="">
        <Image
          src="/over-6-million-users.png"
          alt="Background coin"
          width={360}
          height={360}
          className="object-cover"
        />
      </div>

      {/* Main content */}
      <div className="text-center px-6 ">
        <h1 className="text-4xl font-bold mb-4">
          Over 6 million coin collectors trust{" "}
          <span className="text-orange-400">CoinX</span>
        </h1>

        <p className="text-xl md:text-2xl mb-12 ">
          you're next for us to help!
        </p>

        {/* CTA Button */}
        <Button
          onClick={onNext}
          className="mb-6 bg-orange-500 hover:bg-orange-600 text-white px-12 py-4 rounded-full text-lg font-semibold"
        >
          Continue
        </Button>
      </div>

      {/* Footer */}
      <div className="text-xs  text-center px-4">
        <p>CoinX is a AI rights reserved. By continuing, you agree to our</p>
        <p>Terms & Conditions • Privacy Policy • Subscription Policy</p>
        <p>
          Also you agree to our use of third-party services from Apple Store
        </p>
      </div>
    </div>
  );
}
