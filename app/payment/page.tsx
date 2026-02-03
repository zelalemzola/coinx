"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import convertToSubcurrency from "@/lib/convertToSubcurrency";
import CheckoutPage from "@/components/payment/CheckoutPage";
import { motion } from "framer-motion";
import { Shield, Loader2 } from "lucide-react";
import Link from "next/link";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY!,
);

function PaymentContent() {
  const searchParams = useSearchParams();
  const plan = searchParams.get("plan") ?? "";
  const amountParam = searchParams.get("amount");
  const amount = useMemo(() => {
    const n = amountParam ? parseFloat(amountParam) : NaN;
    return Number.isFinite(n) && n > 0 ? n : null;
  }, [amountParam]);

  if (amount === null) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-6 text-white">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center max-w-md"
        >
          <h1 className="text-xl font-bold mb-2">Invalid payment details</h1>
          <p className="text-gray-400 mb-6">
            Please choose a plan from the pricing page to continue.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 hover:bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200"
          >
            Back to pricing
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="relative z-10 max-w-xl mx-auto px-6 py-12">
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-6"
          >
            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">C</span>
            </div>
            <span className="font-semibold text-lg">CoinX</span>
          </Link>
          <div className="flex items-center gap-2 rounded-full bg-orange-500/20 border border-orange-400/30 px-3 py-1.5 text-sm font-medium text-orange-400 w-fit mb-4">
            <Shield className="h-3.5 w-3.5" />
            Secure checkout
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-1">
            Complete your purchase
          </h1>
          <p className="text-gray-400">
            {plan ? (
              <>
                <span className="font-medium text-orange-400">{plan}</span> — $
                {amount.toFixed(2)} one-time
              </>
            ) : (
              <>${amount.toFixed(2)} one-time</>
            )}
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border border-gray-600 bg-gray-800 p-6 shadow-lg"
        >
          <Elements
            stripe={stripePromise}
            options={{
              mode: "payment",
              amount: convertToSubcurrency(amount),
              currency: "usd",
            }}
          >
            <CheckoutPage amount={amount} plan={plan} />
          </Elements>
        </motion.div>
      </div>
    </div>
  );
}

function PaymentFallback() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
      <div className="flex items-center gap-2 text-gray-400">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span>Loading checkout…</span>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<PaymentFallback />}>
      <PaymentContent />
    </Suspense>
  );
}
