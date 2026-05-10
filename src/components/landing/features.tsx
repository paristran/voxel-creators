"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Heart,
  Users,
  Package,
  Handshake,
  BarChart3,
  Wallet,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Tipping & Donations",
    description:
      "Receive tips from fans in local currencies. GCash, MoMo, Dana, OVO, and bank transfer supported out of the box.",
    gradient: "from-pink-500 to-rose-500",
    glowColor: "rgba(236, 72, 153, 0.15)",
  },
  {
    icon: Users,
    title: "Subscriptions",
    description:
      "Build tiered fan memberships with exclusive content. Set your own prices and perks for each tier.",
    gradient: "from-voxel-600 to-magenta-500",
    glowColor: "rgba(139, 92, 246, 0.15)",
  },
  {
    icon: Package,
    title: "Digital Products",
    description:
      "Sell templates, presets, courses, eBooks, and more. Instant delivery and unlimited inventory.",
    gradient: "from-electric-500 to-cyan-500",
    glowColor: "rgba(59, 130, 246, 0.15)",
  },
  {
    icon: Handshake,
    title: "Brand Deals",
    description:
      "Get AI-matched sponsorships based on your niche and audience. Negotiate and close deals in-platform.",
    gradient: "from-amber-500 to-orange-500",
    glowColor: "rgba(245, 158, 11, 0.15)",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "Track earnings, growth, and audience insights. Understand your RPM, CPM, and revenue at a glance.",
    gradient: "from-emerald-500 to-teal-500",
    glowColor: "rgba(16, 185, 129, 0.15)",
  },
  {
    icon: Wallet,
    title: "Multi-Currency Payouts",
    description:
      "Withdraw in PHP, IDR, VND, THB, or SGD. Same-day payouts to GCash, MoMo, Dana, OVO, and bank accounts.",
    gradient: "from-voxel-500 to-electric-500",
    glowColor: "rgba(139, 92, 246, 0.15)",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-voxel-600/10 border border-voxel-600/20 mb-4">
            <Sparkles className="w-4 h-4 text-voxel-400" />
            <span className="text-xs font-medium text-voxel-300">
              Everything You Need
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            Monetize <span className="gradient-text">Your Way</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Six powerful tools to turn your creative passion into sustainable income.
            Built specifically for the Southeast Asian creator economy.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card
              key={feature.title}
              sparkle
              className="group relative overflow-hidden p-6 hover:scale-[1.02] transition-transform duration-300"
            >
              {/* Glow effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                style={{ boxShadow: `inset 0 0 80px ${feature.glowColor}` }}
              />

              <CardContent className="relative z-10 p-0">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} mb-4 shadow-lg`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2">
                  {feature.title}
                </h3>

                <p className="text-sm text-muted leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
