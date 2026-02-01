import { Button } from "@/components/ui/button";

export default function SecureMarketplacePage({
  onNext,
}: {
  onNext: () => void;
}) {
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
        <h1 className="text-3xl font-bold mb-12">
          Would you feel more confident selling coins through a secure
          marketplace?
        </h1>

        {/* Answer options */}
        <div className="space-y-4">
          <Button
            onClick={onNext}
            variant="outline"
            className="w-full max-w-md bg-transparent border-gray-600 text-white hover:bg-gray-800 py-6 text-lg rounded-full text-left px-6"
          >
            <span className="mr-3">✅</span>
            Yes, absolutely
          </Button>

          <Button
            onClick={onNext}
            variant="outline"
            className="w-full max-w-md bg-transparent border-gray-600 text-white hover:bg-gray-800 py-6 text-lg rounded-full text-left px-6"
          >
            <span className="mr-3">🤷</span>
            Maybe
          </Button>

          <Button
            onClick={onNext}
            variant="outline"
            className="w-full max-w-md bg-transparent border-gray-600 text-white hover:bg-gray-800 py-6 text-lg rounded-full text-left px-6"
          >
            <span className="mr-3">❌</span>
            No, I prefer offline deals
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
