"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useState } from "react";
import { setReportDraft } from "@/lib/report-utils";

export default function CreateAccountPage({ onNext }: { onNext: () => void }) {
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    const trimmed = email.trim();
    if (trimmed) setReportDraft({ email: trimmed });
    onNext();
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white relative">
      {/* Background with phone mockup */}
      <div className="absolute inset-0 opacity-30">
        <Image
          src="/email-input-background.png"
          alt="Phone with coins collection"
          fill
          className="object-cover"
        />
      </div>

      {/* Header */}
      <div className="absolute top-6 flex items-center gap-2 z-10">
        <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-bold">C</span>
        </div>
        <span className="text-white font-semibold">CoinX</span>
      </div>

      {/* Main content */}
      <div className="text-center px-6 max-w-md z-10">
        <h1 className="text-3xl font-bold mb-2">
          Never lose access to your
          <br />
          coins collection
        </h1>

        <p className="text-gray-300 mb-8">Create personalized account</p>

        {/* Email input */}
        <div className="mb-4">
          <Input
            type="email"
            placeholder="mail@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white text-gray-900 placeholder-gray-500 border-0 rounded-full py-3 px-6 text-center"
          />
        </div>

        {/* Create account button */}
        <Button
          onClick={handleSubmit}
          className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-3 rounded-full text-lg font-semibold w-full mb-4"
        >
          Create account
        </Button>

        {/* Privacy notice */}
        <p className="text-xs text-gray-400 leading-relaxed">
          We respect your privacy and use every effort to protect your personal
          <br />
          data. Email will be used only for login. You may be charged according
          to
          <br />
          your mobile carrier's messaging and data rates.
        </p>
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
