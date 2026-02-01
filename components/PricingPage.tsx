"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import Image from "next/image";

export default function PricingPage({ onNext }: { onNext: () => void }) {
  const [selectedPlan, setSelectedPlan] = useState("pro"); // Default to PRO RICH PLAN

  const plans = [
    {
      id: "limited",
      name: "LIMITED plan",
      price: "1.33",
      originalPrice: "$24.99 $4.99",
      period: "per day",
      isPopular: false,
    },
    {
      id: "pro",
      name: "PRO RICH PLAN",
      price: "0.36",
      originalPrice: "$7.99 $10.99",
      period: "per day",
      isPopular: true,
    },
    {
      id: "annual",
      name: "ANNUAL plan",
      price: "0.27",
      originalPrice: "$201 $99.99",
      period: "per day",
      isPopular: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white relative">
      {/* Header */}
      <div className="absolute top-6 flex items-center gap-2">
        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
          <span className="text-white text-lg font-bold">C</span>
        </div>
        <span className="text-white font-semibold text-lg">CoinX</span>
      </div>

      {/* Main content */}
      <div className="text-center px-6 max-w-md w-full">
        {/* Phone with coins illustration */}
        <div className="mb-8 relative">
          <div className="flex justify-center items-center">
            {/* Phone mockup */}
            <div className="bg-gray-800 rounded-2xl p-4 relative">
              <div className="bg-white rounded-xl w-24 h-32 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-2">
                  <div className="w-8 h-8 bg-orange-400 rounded-full"></div>
                  <div className="w-8 h-8 bg-yellow-500 rounded-full"></div>
                  <div className="w-8 h-8 bg-gray-400 rounded-full"></div>
                  <div className="w-8 h-8 bg-orange-600 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Floating coins */}
            <div className="absolute -left-8 -top-4">
              <div className="w-12 h-12 bg-yellow-600 rounded-full"></div>
            </div>
            <div className="absolute -right-6 -top-2">
              <div className="w-10 h-10 bg-orange-500 rounded-full"></div>
            </div>
            <div className="absolute -left-6 top-8">
              <div className="w-8 h-8 bg-gray-400 rounded-full"></div>
            </div>
            <div className="absolute -right-8 top-12">
              <div className="w-14 h-14 bg-yellow-500 rounded-full"></div>
            </div>
            <div className="absolute -left-4 bottom-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
            </div>
            <div className="absolute -right-4 bottom-2">
              <div className="w-12 h-12 bg-orange-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold mb-8 leading-tight">
          💰 You're Sitting on
          <br />
          Potential Treasure –<br />
          <span className="text-orange-400">Don't Miss Out!</span>
        </h1>

        {/* Pricing plans */}
        <div className="space-y-3 mb-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`relative p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                selectedPlan === plan.id
                  ? plan.isPopular
                    ? "bg-orange-500 border-orange-400"
                    : "bg-gray-700 border-gray-500"
                  : "bg-gray-800 border-gray-600 hover:border-gray-500"
              }`}
            >
              {/* Most Popular Badge */}
              {plan.isPopular && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                  <div className="bg-orange-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
                    🔥 MOST POPULAR
                  </div>
                </div>
              )}

              {/* Radio button */}
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedPlan === plan.id
                      ? "border-white bg-white"
                      : "border-gray-400"
                  }`}
                >
                  {selectedPlan === plan.id && (
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  )}
                </div>
              </div>

              {/* Plan content */}
              <div className="ml-8 flex justify-between items-center">
                <div className="text-left">
                  <div
                    className={`font-semibold ${
                      selectedPlan === plan.id && plan.isPopular
                        ? "text-white"
                        : "text-white"
                    }`}
                  >
                    {plan.name}
                  </div>
                  <div
                    className={`text-sm ${
                      selectedPlan === plan.id && plan.isPopular
                        ? "text-orange-100"
                        : "text-gray-400"
                    }`}
                  >
                    {plan.originalPrice}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-2xl font-bold ${
                      selectedPlan === plan.id && plan.isPopular
                        ? "text-white"
                        : "text-white"
                    }`}
                  >
                    {plan.price}
                  </div>
                  <div
                    className={`text-sm ${
                      selectedPlan === plan.id && plan.isPopular
                        ? "text-orange-100"
                        : "text-gray-400"
                    }`}
                  >
                    {plan.period}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <Button
          onClick={onNext}
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full text-lg font-semibold w-full"
        >
          TRY 7-DAY TRIAL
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
