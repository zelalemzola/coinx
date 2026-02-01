import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function LandingPage({ onNext }: { onNext: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-white relative overflow-hidden ">
      {/* Background coin image */}
      <div className="absolute inset-0 ">
        <Image
          src="/landing.png"
          alt="Background coin"
          fill
          className="object-cover"
        />
      </div>

      {/* Header */}
      <div className="absolute top-6 flex items-center gap-2">
        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-bold">C</span>
        </div>
        <span className="text-white font-semibold">CoinX</span>
      </div>

      {/* Main content */}
      <div className="text-center z-10 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Welcome to the world
          <br />
          of <span className="text-orange-400">CoinX!</span>
        </h1>

        <p className="text-lg mb-8 opacity-90">Identify 330,000+ coins</p>

        {/* Stats badges */}
        <div className="flex gap-4 justify-center mb-12">
          <div className="bg-white font-bold rounded-full px-8 py-2">
            <span className="text-orange-300 text-2xl font-bold">6mln+</span>
            <br />
            <span className="text-xs text-orange-300 tex-xl">users choice</span>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-full px-10 py-2">
            <span className="text-orange-300 font-bold text-2xl">4,5</span>
            <br />
            <span className="text-xs opacity-80 text-xl">rating</span>
          </div>
        </div>

        {/* CTA Button */}
        <Button
          onClick={onNext}
          className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-3 rounded-full text-lg font-semibold"
        >
          Start Now
        </Button>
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
