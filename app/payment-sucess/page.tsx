"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle,
  FileText,
  Download,
  Loader2,
  Coins,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  getReportDraft,
  generateReportFromAnswers,
  type GeneratedReport,
} from "@/lib/report-utils";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const amount = searchParams.get("amount") ?? "";
  const plan = searchParams.get("plan") ?? "";
  const [open, setOpen] = useState(false);
  const [report, setReport] = useState<GeneratedReport | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(true);
  }, []);

  useEffect(() => {
    const draft = getReportDraft();
    setReport(generateReportFromAnswers(draft.answers || {}));
  }, []);

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-12 print:py-6 print:max-w-none print:bg-white print:text-gray-900">
        {/* Success header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`text-center mb-10 ${report ? "print:hidden" : ""}`}
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 text-green-400 mb-6">
            <CheckCircle className="h-9 w-9" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Payment successful</h1>
          {amount && (
            <p className="text-gray-400 mb-4">
              {plan && <span className="font-medium text-orange-400">{plan}</span>}
              {plan && " — "}${amount} paid successfully.
            </p>
          )}
          {!report && (
            <p className="text-gray-400 text-sm max-w-md mx-auto mb-6">
              No report data found. Complete the flow and payment to see your
              personalized CoinX report.
            </p>
          )}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-orange-400 print:hidden"
          >
            <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">C</span>
            </div>
            <span className="font-semibold">CoinX</span>
          </Link>
        </motion.div>

        {/* Report content - CoinX theme */}
        {report && (
          <motion.div
            ref={reportRef}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="report-print-area space-y-6"
          >
            <div className="rounded-2xl border border-gray-600 bg-gray-800 overflow-hidden shadow-lg print:border-gray-200 print:bg-white">
              {/* Report header */}
              <div className="flex items-center gap-4 p-6 border-b border-gray-600 bg-gray-700/50 print:border-gray-200 print:bg-gray-50">
                <div className="h-12 w-12 rounded-full bg-orange-500 flex items-center justify-center shrink-0 print:bg-orange-100">
                  <FileText className="h-6 w-6 text-white print:text-orange-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white print:text-gray-900">
                    Your CoinX Premium Report
                  </h2>
                  <p className="text-sm text-gray-400 print:text-gray-600">
                    {report.email && `Prepared for ${report.email}`}
                    {report.planName && ` · ${report.planName}`}
                    {report.planAmount && ` · ${report.planAmount}`}
                  </p>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Your interest */}
                <div className="rounded-xl bg-gray-700/50 p-4 print:bg-gray-50 print:border print:border-gray-200">
                  <p className="text-xs font-medium text-orange-400 uppercase tracking-wide mb-1 print:text-orange-600">
                    Based on your journey
                  </p>
                  <p className="text-sm text-gray-200 print:text-gray-800">
                    {report.interestInValue}
                  </p>
                </div>

                {/* What you get */}
                <div>
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2 print:text-gray-900">
                    <Sparkles className="h-4 w-4 text-orange-400 print:text-orange-600" />
                    What you get with CoinX
                  </h3>
                  <ul className="space-y-2">
                    {report.whatYouGet.map((item: string, i: number) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-gray-300 print:text-gray-700"
                      >
                        <span className="text-orange-400 print:text-orange-600">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Coin types explored */}
                <div>
                  <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2 print:text-gray-900">
                    <Coins className="h-4 w-4 text-orange-400 print:text-orange-600" />
                    Coin types you can explore
                  </h3>
                  <ul className="space-y-2">
                    {report.coinTypesExplored.map((item: string, i: number) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-gray-300 print:text-gray-700"
                      >
                        <span className="text-orange-400 print:text-orange-600">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Your strengths */}
                <div>
                  <h3 className="text-sm font-semibold text-white mb-3 print:text-gray-900">
                    Your collection strengths
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {report.strengths.map((s: string, i: number) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-sm print:bg-orange-100 print:text-orange-800"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Personalized tips */}
                <div className="rounded-lg border-2 border-orange-500/30 bg-orange-500/10 p-4 space-y-3 print:border-orange-200 print:bg-orange-50/50">
                  <h3 className="text-sm font-semibold text-orange-400 print:text-orange-800">
                    Personalized tips for you
                  </h3>
                  <ul className="space-y-2">
                    {report.tips.map((tip: string, i: number) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-gray-200 print:text-gray-800"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-500 text-white text-xs font-medium print:bg-orange-600">
                          {i + 1}
                        </span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Download / Print */}
            <div className="flex flex-wrap gap-3 print:hidden">
              <Button
                onClick={handleDownloadPdf}
                className="bg-orange-500 hover:bg-orange-600 text-white rounded-full"
              >
                <Download className="h-4 w-4 mr-2" />
                Download / Print report
              </Button>
              <Link href="/">
                <Button
                  variant="outline"
                  className="rounded-full border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
                >
                  Back to home
                </Button>
              </Link>
            </div>
          </motion.div>
        )}

        {!report && (
          <div className="print:hidden">
            <Link href="/">
              <Button className="rounded-full bg-orange-500 hover:bg-orange-600 text-white">
                Back to home
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* Popup: do not reload before reading/downloading report */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={true}
          className="sm:max-w-md border-gray-600 bg-gray-800 text-white print:hidden"
        >
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="rounded-full bg-green-500/20 p-2">
                <CheckCircle className="h-5 w-5 text-green-400" />
              </div>
              <DialogTitle className="text-lg">Payment successful</DialogTitle>
            </div>
            <DialogDescription className="text-left text-gray-300 pt-2">
              Please don&apos;t reload before finishing reading your report or
              before you download your report. If you reload, you may lose access
              to your report and be sent back to the pricing page.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-6">
            <Button
              onClick={() => setOpen(false)}
              className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white rounded-full"
            >
              I understand
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PaymentSuccessFallback() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
      <div className="flex items-center gap-2 text-gray-400">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span>Loading…</span>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<PaymentSuccessFallback />}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
