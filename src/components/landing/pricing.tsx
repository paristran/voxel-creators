"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Zap, Building2 } from "lucide-react";
import { formatLocalCurrency } from "@/lib/utils";

const tiers = [
  {
    name: "Free",
    description: "Get started and test the waters",
    price: "$0",
    period: "forever",
    fee: "5%",
    icon: Sparkles,
    gradient: "from-zinc-500 to-zinc-400",
    features: [
      "Basic tipping page",
      "Up to 3 digital products",
      "Standard analytics",
      "Email support",
      "5% platform fee",
      "Monthly payouts",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Creator",
    description: "For serious creators ready to scale",
    price: "$15",
    localPrices: [
      { currency: "PHP", amount: 850 },
      { currency: "IDR", amount: 236000 },
      { currency: "VND", amount: 368000 },
    ],
    period: "/month",
    fee: "3%",
    icon: Zap,
    gradient: "from-voxel-600 to-magenta-500",
    features: [
      "Custom storefront",
      "Unlimited products",
      "Premium analytics & insights",
      "Brand deal marketplace access",
      "3% platform fee",
      "Weekly payouts",
      "Priority support",
      "Custom domain",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Studio",
    description: "For teams and agencies",
    price: "$39",
    localPrices: [
      { currency: "PHP", amount: 2200 },
      { currency: "IDR", amount: 614000 },
      { currency: "VND", amount: 958000 },
    ],
    period: "/month",
    fee: "1%",
    icon: Building2,
    gradient: "from-electric-500 to-voxel-600",
    features: [
      "Everything in Creator",
      "Team management (up to 10)",
      "API access",
      "1% platform fee",
      "Same-day payouts",
      "Dedicated account manager",
      "White-label option",
      "Advanced revenue splits",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-voxel-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-voxel-600/10 border border-voxel-600/20 mb-4">
            <Sparkles className="w-4 h-4 text-voxel-400" />
            <span className="text-xs font-medium text-voxel-300">
              Simple Pricing
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            Plans That <span className="gradient-text">Scale With You</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Start free, grow at your own pace. Local pricing available in your currency.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              sparkle={tier.popular}
              glow={tier.popular ? "purple" : "none"}
              className={`relative p-6 flex flex-col ${
                tier.popular
                  ? "border-voxel-600/50 scale-[1.02] shadow-xl shadow-voxel-600/10"
                  : ""
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-voxel-600 to-magenta-500 text-white text-xs font-bold">
                  Most Popular
                </div>
              )}

              <CardHeader className="p-0 pb-6">
                <div
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${tier.gradient} mb-3`}
                >
                  <tier.icon className="w-5 h-5 text-white" />
                </div>
                <CardTitle className="text-xl">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>

              <CardContent className="p-0 flex-1 flex flex-col">
                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-foreground">
                      {tier.price}
                    </span>
                    <span className="text-sm text-muted">{tier.period}</span>
                  </div>
                  {tier.localPrices && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {tier.localPrices.map((lp) => (
                        <span
                          key={lp.currency}
                          className="text-xs px-2 py-0.5 rounded-md bg-surface text-muted"
                        >
                          {formatLocalCurrency(
                            lp.amount /
                              ({
                                PHP: 56.5,
                                IDR: 15750,
                                VND: 24500,
                                THB: 35.5,
                              }[lp.currency] || 1),
                            lp.currency
                          )}
                          /mo
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-voxel-400 mt-1">
                    {tier.fee} platform fee
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-voxel-400 mt-0.5 shrink-0" />
                      <span className="text-sm text-muted">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  className="w-full"
                  variant={tier.popular ? "sparkle" : "secondary"}
                >
                  {tier.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
