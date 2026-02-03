import { Button } from "@/components/ui/button";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { setReportDraft } from "@/lib/report-utils";

export default function FinalPage({ onNext }: { onNext: () => void }) {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const plans = [
    {
      id: "limited",
      name: "LIMITED plan",
      originalPrice: "$24.99",
      price: "$4.99",
      perDay: "1.33",
      popular: false,
      amount: 4.99,
    },
    {
      id: "pro",
      name: "PRO RICH PLAN",
      originalPrice: "$27.99",
      price: "$10.99",
      perDay: "0.36",
      popular: true,
      amount: 10.99,
    },
    {
      id: "annual",
      name: "ANNUAL plan",
      originalPrice: "$201",
      price: "$99.99",
      perDay: "0.27",
      popular: false,
      amount: 99.99,
    },
  ];

  const handleTryTrial = () => {
    const plan = plans.find((p) => p.id === selectedPlan);
    if (plan) {
      setReportDraft({ plan: plan.id, planAmount: plan.amount });
      const params = new URLSearchParams({
        plan: plan.name,
        amount: String(plan.amount),
      });
      router.push(`/payment?${params.toString()}`);
      return;
    }
    onNext();
  };

  const faqs = [
    "Why do I need the CoinX app?",
    "How do I get access to the app?",
    "How can I cancel my subscription?",
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-gray-900 z-10 py-4">
        <div className="flex items-center justify-center gap-2">
          <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">C</span>
          </div>
          <span className="text-white font-semibold">CoinX</span>
        </div>
      </div>

      {/* Hero Section with Floating Coins */}
      <div className="relative px-6 py-8 text-center">
        {/* Floating coins */}
        <div className="-mt-20 w-full mx-auto max-w-md  scale-50">
         <Image src='/coins-orbit.png' alt='' width={480} height={180} className=""/>
        </div>

        <div className="-mt-10">
          <h1 className="text-3xl font-bold mb-2">
            💰 You're Sitting on Potential Treasure <br/>
            <span className="text-orange-400">Don't Miss Out!</span>
          </h1>
        </div>

        {/* Pricing Plans */}
        <div className="space-y-4 mt-8 max-w-md mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`relative p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                selectedPlan === plan.id
                  ? plan.popular
                    ? "bg-orange-500 border-orange-400"
                    : "bg-gray-700 border-gray-500"
                  : "bg-gray-800 border-gray-600 hover:border-gray-500"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-orange-600 text-white text-xs px-3 py-1 rounded-full">
                  ⭐ MOST POPULAR
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-4 h-4 rounded-full border-2 ${
                      selectedPlan === plan.id
                        ? "bg-white border-white"
                        : "border-gray-400"
                    }`}
                  >
                    {selectedPlan === plan.id && (
                      <div className="w-full h-full rounded-full bg-orange-500"></div>
                    )}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">{plan.name}</div>
                    <div className="text-sm opacity-75">
                      <span className="line-through">{plan.originalPrice}</span>{" "}
                      {plan.price}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{plan.perDay}</div>
                  <div className="text-sm opacity-75">per day</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <Button
          onClick={handleTryTrial}
          className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-3 rounded-full text-lg font-semibold mt-8 w-full max-w-md"
        >
          TRY 7-DAY TRIAL
        </Button>
      </div>

      {/* What you get section */}
      <div className="px-6 py-12 text-center">
        {/* Trust badges */}
        <div className="flex justify-center gap-8 mb-8">
          <div className="text-center">
            <div className="text-orange-500 text-xs mb-1">
              🛡️ 30-day money-back guarantee
            </div>
          </div>
          <div className="text-center">
            <div className="text-orange-500 text-xs mb-1">
              🔒 Pay safe and secure
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-12 mb-8">
          <div className="text-center">
            <div className="text-orange-400 text-2xl font-bold">6 M+</div>
            <div className="text-sm opacity-75">Users & Collectors</div>
          </div>
          <div className="text-center">
            <div className="text-orange-400 text-2xl font-bold">5000+</div>
            <div className="text-sm opacity-75">Five-star Ratings</div>
          </div>
        </div>

        {/* Phone mockup */}
        <div className="relative mb-8">
          <Image
            src="/what-you-get-with-coinin.png"
            alt="CoinX app interface"
            width={300}
            height={400}
            className="mx-auto"
          />
        </div>

        <h2 className="text-2xl font-bold mb-6">
          ⚡ What you get with
          <br />
          CoinX:
        </h2>

        {/* Features */}
        <div className="space-y-3 max-w-sm mx-auto">
          <div className="bg-orange-500 text-white px-4 py-2 rounded-full">
            🔍 Identify 330,000+ coins
          </div>
          <div className="bg-yellow-600 text-white px-4 py-2 rounded-full">
            ✨ Know actual coin value
          </div>
          <div className="bg-purple-600 text-white px-4 py-2 rounded-full">
            💰 Sell & buy rare coins
          </div>
          <div className="bg-gray-600 text-white px-4 py-2 rounded-full">
            📚 Discover coin facts
          </div>
        </div>
      </div>

      {/* Steps Section */}
      <div className="px-6 py-12">
        <div className="space-y-12 max-w-lg mx-auto">
          {/* Step 1 */}
          <div className="flex items-center  gap-6">
            <div className="text-6xl font-bold text-gray-600">1</div>
            <div className="flex-1  ">
              <div className="bg-gray-800 rounded-2xl p-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold mb-1">
                    Scan coins and
                    <br />
                    know the actual
                    <br />
                    price
                  </h3>
                </div>
                <div className="w-20 h-20">
                  <Image
                    src="/step1.png"
                    alt="Scan coins"
                    width={80}
                    height={80}
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-center gap-6">
            <div className="text-6xl font-bold text-gray-600">2</div>
            <div className="flex-1">
              <div className="bg-gray-800 rounded-2xl p-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold mb-1">
                    Grow your
                    <br />
                    collection
                  </h3>
                </div>
                <div className="w-20 h-20">
                  <Image
                    src="/step2.png"
                    alt="Grow collection"
                    width={80}
                    height={80}
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-center gap-6">
            <div className="text-6xl font-bold text-gray-600">3</div>
            <div className="flex-1">
              <div className="bg-gray-800 rounded-2xl p-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold mb-1">
                    Sell & Buy Rare
                    <br />
                    Coins with other
                    <br />
                    users
                  </h3>
                </div>
                <div className="w-20 h-20">
                  <Image
                    src="/step3.png"
                    alt="Sell and buy coins"
                    width={80}
                    height={80}
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Unlock Premium */}
        <div className="text-center mt-12">
          <h2 className="text-orange-400 text-xl font-bold mb-6">
            Unlock Premium NOW!
          </h2>

          {/* Pricing Plans Repeat */}
          <div className="space-y-4 max-w-md mx-auto">
            {plans.map((plan) => (
              <div
                key={`bottom-${plan.id}`}
                onClick={() => setSelectedPlan(plan.id)}
                className={`relative p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  selectedPlan === plan.id
                    ? plan.popular
                      ? "bg-orange-500 border-orange-400"
                      : "bg-gray-700 border-gray-500"
                    : "bg-gray-800 border-gray-600 hover:border-gray-500"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-orange-600 text-white text-xs px-3 py-1 rounded-full">
                    ⭐ MOST POPULAR
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        selectedPlan === plan.id
                          ? "bg-white border-white"
                          : "border-gray-400"
                      }`}
                    >
                      {selectedPlan === plan.id && (
                        <div className="w-full h-full rounded-full bg-orange-500"></div>
                      )}
                    </div>
                    <div className="text-left">
                      <div className="font-semibold">{plan.name}</div>
                      <div className="text-sm opacity-75">
                        <span className="line-through">
                          {plan.originalPrice}
                        </span>{" "}
                        {plan.price}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{plan.perDay}</div>
                    <div className="text-sm opacity-75">per day</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Coin Facts Section */}
      <div className="px-6 py-12 text-center">
        <div className="mb-8">
          <div className="flex justify-center gap-8 mb-4">
            <div className="text-orange-500 text-xs">
              🛡️ 30-day money-back guarantee
            </div>
            <div className="text-orange-500 text-xs">
              🔒 Pay safe and secure
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-8">
          Discover new unexpected facts
        </h2>

        {/* Roman Empire Fact */}
        <div className="relative max-w-md mx-auto mb-8">
          <div className="bg-gray-800 rounded-2xl p-6">
            <div className="absolute -top-4 left-4 bg-orange-500 text-white text-xs px-3 py-1 rounded-full">
              Fact #71
            </div>
            <h3 className="font-bold text-lg mb-2">Roman Empire</h3>
            <p className="text-sm opacity-75">
              Coins displayed emperors' achievements & divine favor to
              <br />
              legitimize power
            </p>
          </div>
          {/* Floating coins around the fact */}
          <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-500 rounded-full"></div>
          <div className="absolute top-4 -left-3 w-6 h-6 bg-orange-400 rounded-full"></div>
          <div className="absolute -bottom-2 right-8 w-7 h-7 bg-yellow-600 rounded-full"></div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="px-6 py-12 text-center">
        <h2 className="text-2xl font-bold mb-2">Search for new facts in</h2>
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">C</span>
          </div>
          <span className="text-white font-semibold text-xl">CoinX</span>
        </div>

        {/* Testimonials */}
        <div className="space-y-8 max-w-lg mx-auto">
          <div className="bg-gray-800 rounded-2xl p-6">
            <div className="text-orange-400 text-4xl mb-4">"</div>
            <p className="text-sm leading-relaxed mb-4">
              I'm Sarah, and a few weeks ago, I was cleaning out my late
              grandfather's attic when I stumbled upon an old coin collection.
              Out of curiosity, I used CoinX to scan one of the coins—and I
              couldn't believe it was worth $8,500! I sold it securely on the
              CoinX marketplace without any commission and used the money to
              kickstart my dream photography business.
            </p>
            <div className="text-orange-400 font-semibold">Sarah J</div>
            <div className="flex justify-center gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">
                  ⭐
                </span>
              ))}
            </div>
          </div>

          <div className="bg-gray-800 rounded-2xl p-6">
            <p className="text-sm leading-relaxed mb-4">
              I'm John, and last month I received an unusual-looking coin as
              change at a gas station. I remembered I had CoinX installed and
              decided to scan it. To my shock, the coin was valued at $4,200! I
              quickly sold it on the CoinX marketplace with zero commission and
              used the money to take my family on a long overdue vacation.
            </p>
            <div className="text-orange-400 font-semibold">John D</div>
            <div className="flex justify-center gap-1 mt-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">
                  ⭐
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="px-6 py-12">
        <div className="max-w-lg mx-auto">
          {/* Coin grid */}
          <div >
            <Image
              src="/usa-cents.png"
              alt="Lincoln cent"
              width={340}
              height={340}
              className="rounded-lg items-center mx-auto mb-4"
            />
            
        
          </div>

          <h2 className="text-2xl font-bold text-center mb-8">
            We are ready to answer
            <br />
            your questions
          </h2>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-2xl p-4 cursor-pointer"
                onClick={() =>
                  setExpandedFaq(expandedFaq === index ? null : index)
                }
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{faq}</span>
                  <span className="text-orange-400 text-xl">
                    {expandedFaq === index ? "−" : "+"}
                  </span>
                </div>
                {expandedFaq === index && (
                  <div className="mt-4 text-sm opacity-75">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-8 text-center">
        <div className="text-xs opacity-60 space-y-1">
          <p>2025 © All rights reserved. By continuing, you agree to our</p>
          <p>Terms & Conditions • Privacy Policy • Subscription Policy</p>
          <p>Also, you agree to our use of Meta Pixel and Apple Store</p>
        </div>
      </div>
    </div>
  );
}
