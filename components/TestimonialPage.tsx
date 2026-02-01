import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function TestimonialPage({ onNext }: { onNext: () => void }) {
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
        {/* Testimonial card */}
        <div className="bg-white rounded-3xl p-8 mb-8 text-gray-900">
          {/* Profile image */}
          <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden">
            <Image
              src="/mike-cooper.png"
              alt="Mike Cooper"
              width={80}
              height={80}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Name */}
          <h3 className="text-lg font-semibold mb-2">Mike Cooper</h3>

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-yellow-400 text-lg">
                ⭐
              </span>
            ))}
          </div>

          {/* Testimonial text */}
          <p className="text-sm leading-relaxed text-left">
            I'm Mike, and last month I found an old coin in my change at the
            store. Luckily, I had CoinX on my phone so I scanned it—and it
            turned out to be worth <span className="font-bold">$6,000!</span>
          </p>

          <p className="text-sm leading-relaxed text-left mt-3">
            I sold it safely on the <span className="font-bold">CoinX</span>{" "}
            marketplace with zero commission and made Christmas unforgettable
            with gifts for my kids!
          </p>
        </div>

        {/* Continue Button */}
        <Button
          onClick={onNext}
          className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-3 rounded-full text-lg font-semibold w-full max-w-xs"
        >
          CONTINUE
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
