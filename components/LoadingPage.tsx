import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function LoadingPage({ onNext }: { onNext: () => void }) {
  const [progress, setProgress] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(0);

  const steps = [
    "Preparing insights",
    "Verifying market data",
    "Ensuring accuracy",
    "Loading CoinX...",
  ];

  useEffect(() => {
    // Animate progress from 0 to 100% over 4 seconds
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2; // Increment by 2% every 80ms (4 seconds total)
      });
    }, 80);

    // Animate checklist items
    const stepInterval = setInterval(() => {
      setCompletedSteps((prev) => {
        if (prev >= steps.length) {
          clearInterval(stepInterval);
          return steps.length;
        }
        return prev + 1;
      });
    }, 1000); // Complete one step every second

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, []);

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
        {/* Progress circle */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          {/* Background circle */}
          <div className="absolute inset-0 rounded-full border-8 border-gray-700"></div>

          {/* Animated progress circle */}
          <svg
            className="absolute inset-0 w-full h-full transform -rotate-90"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="42"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-orange-500"
              strokeDasharray={`${2.64 * progress} 264`}
              strokeLinecap="round"
              style={{
                transition: "stroke-dasharray 0.3s ease-in-out",
              }}
            />
          </svg>

          {/* Progress text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-orange-500 text-sm mb-1">📊</div>
              <div className="text-2xl font-bold">{Math.round(progress)}%</div>
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-bold mb-8">
          Tailoring your CoinX
          <br />
          experience for you 🎯
        </h1>

        {/* Progress steps */}
        <div className="space-y-3 mb-12 text-left max-w-xs mx-auto">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 transition-all duration-500 ${
                index < completedSteps ? "opacity-100" : "opacity-50"
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center transition-all duration-500 ${
                  index < completedSteps
                    ? "bg-green-500 scale-110"
                    : index === completedSteps
                      ? "bg-orange-500 animate-pulse"
                      : "bg-gray-600"
                }`}
              >
                {index < completedSteps && (
                  <span className="text-white text-xs animate-fadeIn">✓</span>
                )}
              </div>
              <span
                className={`transition-colors duration-500 ${
                  index < completedSteps ? "text-white" : "text-gray-400"
                }`}
              >
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Continue Button */}
        <Button
          onClick={onNext}
          className={`bg-orange-600 hover:bg-orange-700 text-white px-12 py-3 rounded-full text-lg font-semibold transition-opacity duration-500 ${
            progress >= 100 ? "opacity-100" : "opacity-50 cursor-not-allowed"
          }`}
          disabled={progress < 100}
        >
          Continue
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

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
