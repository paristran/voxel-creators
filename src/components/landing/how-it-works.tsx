"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { UserPlus, Palette, DollarSign, ArrowRight, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Page",
    description:
      "Sign up in 60 seconds. Customize your storefront with your brand colors, bio, and social links. Your Voxel page is live instantly.",
    gradient: "from-voxel-600 to-magenta-500",
    detail: "No approval process needed",
  },
  {
    number: "02",
    icon: Palette,
    title: "Set Up Monetization",
    description:
      "Add tipping, create subscription tiers, upload digital products, or opt into brand deals. Mix and match to fit your content style.",
    gradient: "from-magenta-500 to-pink-500",
    detail: "5+ revenue streams",
  },
  {
    number: "03",
    icon: DollarSign,
    title: "Earn & Get Paid",
    description:
      "Share your Voxel link everywhere. Fans support you in their local currency. Withdraw to GCash, MoMo, bank transfer, and more.",
    gradient: "from-electric-500 to-voxel-600",
    detail: "Same-day payouts available",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-electric-500/10 border border-electric-500/20 mb-4">
            <Sparkles className="w-4 h-4 text-electric-400" />
            <span className="text-xs font-medium text-electric-300">
              Simple Process
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            Start Earning in <span className="gradient-text-blue">3 Steps</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            From sign-up to first payout in under 24 hours. No complicated setup required.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((step, idx) => (
            <React.Fragment key={step.number}>
              <div className="text-center">
                <Card sparkle className="p-6 hover:scale-[1.02] transition-transform duration-300 h-full">
                  <CardContent className="p-0 flex flex-col items-center">
                    {/* Step number */}
                    <span className="text-xs font-mono text-voxel-400 mb-4">
                      STEP {step.number}
                    </span>

                    {/* Icon */}
                    <div
                      className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} mb-4 shadow-lg`}
                    >
                      <step.icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {step.title}
                    </h3>

                    <p className="text-sm text-muted leading-relaxed mb-3">
                      {step.description}
                    </p>

                    <span className="text-xs px-3 py-1 rounded-full bg-voxel-600/10 text-voxel-300">
                      {step.detail}
                    </span>
                  </CardContent>
                </Card>
              </div>

              {/* Arrow between steps (hidden on mobile) */}
              {idx < steps.length - 1 && (
                <div className="hidden md:flex items-center justify-center">
                  <ArrowRight className="w-6 h-6 text-voxel-600/30" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
