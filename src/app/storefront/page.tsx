"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Heart,
  Users,
  Star,
  Package,
  ExternalLink,
  Gift,
  DollarSign,
  Check,
  Sparkles,
  ArrowLeft,
  MessageCircle,
  Zap,
  Crown,
} from "lucide-react";

const creator = {
  name: "Maya Cruz",
  handle: "@mayacreates",
  bio: "Lifestyle & beauty creator from Manila. Sharing tips, tutorials, and behind-the-scenes of my creative journey.",
  country: "Philippines",
  flag: "🇵🇭",
  avatar: "MC",
  stats: {
    subscribers: "12.4K",
    totalTips: "$8.2K",
    content: "156",
    rating: "4.9",
  },
  socials: ["TikTok", "Instagram", "YouTube"],
};

const subscriptionTiers = [
  {
    name: "Free",
    price: "$0",
    icon: Star,
    gradient: "from-zinc-500 to-zinc-400",
    features: [
      "Public posts",
      "Community access",
      "Monthly newsletter",
    ],
    popular: false,
  },
  {
    name: "Supporter",
    price: "$5",
    period: "/month",
    icon: Zap,
    gradient: "from-voxel-600 to-magenta-500",
    features: [
      "Everything in Free",
      "Exclusive content",
      "Early access to videos",
      "Discord community",
      "Monthly Q&A",
    ],
    popular: true,
  },
  {
    name: "VIP",
    price: "$15",
    period: "/month",
    icon: Crown,
    gradient: "from-electric-500 to-voxel-600",
    features: [
      "Everything in Supporter",
      "1-on-1 monthly chat",
      "Custom shoutouts",
      "Behind-the-scenes content",
      "Free digital products",
      "Priority support",
    ],
    popular: false,
  },
];

const products = [
  {
    name: "Lightroom Preset Pack",
    description: "20+ mobile & desktop presets for that aesthetic Manila vibe",
    price: "$12",
    sales: 247,
    icon: "🎨",
    gradient: "from-voxel-600 to-magenta-500",
  },
  {
    name: "Content Creator Starter Kit",
    description: "Templates, planning sheets, and guides for new creators",
    price: "$19",
    sales: 183,
    icon: "📋",
    gradient: "from-electric-500 to-cyan-500",
  },
  {
    name: "Video Editing Course",
    description: "Complete guide to editing viral TikTok and Reels content",
    price: "$29",
    sales: 94,
    icon: "🎬",
    gradient: "from-magenta-500 to-pink-500",
  },
  {
    name: "Beauty Brand Contact List",
    description: "50+ verified brand contacts for PH beauty creators",
    price: "$8",
    sales: 412,
    icon: "💄",
    gradient: "from-amber-500 to-orange-500",
  },
];

const tipAmounts = [3, 5, 10, 25];

const testimonials = [
  {
    name: "Carlo M.",
    tier: "VIP",
    text: "Maya's VIP content is worth every penny. The 1-on-1 chats have been incredibly helpful for my own creator journey.",
  },
  {
    name: "Anh T.",
    tier: "Supporter",
    text: "Love the exclusive content! The early access to videos makes me feel like a true insider.",
  },
  {
    name: "Budi S.",
    tier: "VIP",
    text: "The Lightroom presets alone are worth the subscription. Plus Maya is super responsive and genuine.",
  },
];

export default function StorefrontPage() {
  const [selectedTip, setSelectedTip] = useState<number | null>(5);
  const [customTip, setCustomTip] = useState("");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-card-border bg-card/50 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-voxel-600 to-magenta-500">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold gradient-text">Voxel</span>
          </Link>
          <Link href="/dashboard">
            <Button size="sm" variant="secondary">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-12">
        {/* Creator hero */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-br from-voxel-600 to-magenta-500 text-white text-3xl font-bold shadow-xl shadow-voxel-600/30 mb-4">
            {creator.avatar}
          </div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1">
            {creator.name}
          </h1>
          <p className="text-muted mb-2">
            {creator.handle} {creator.flag}
          </p>
          <p className="text-sm text-muted max-w-md mx-auto mb-4">
            {creator.bio}
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-6">
            {Object.entries(creator.stats).map(([label, value]) => (
              <div key={label} className="text-center">
                <p className="text-lg font-bold gradient-text">{value}</p>
                <p className="text-xs text-muted capitalize">{label}</p>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center gap-2 mt-4">
            {creator.socials.map((social) => (
              <span
                key={social}
                className="text-xs px-3 py-1 rounded-full bg-surface border border-card-border text-muted"
              >
                {social}
              </span>
            ))}
          </div>
        </div>

        {/* Subscription Tiers */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            Choose Your <span className="gradient-text">Access Level</span>
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {subscriptionTiers.map((tier) => (
              <Card
                key={tier.name}
                sparkle={tier.popular}
                glow={tier.popular ? "purple" : "none"}
                className={`p-5 flex flex-col ${
                  tier.popular ? "border-voxel-600/50 shadow-lg shadow-voxel-600/10" : ""
                }`}
              >
                <CardContent className="p-0 flex flex-col flex-1">
                  {tier.popular && (
                    <span className="text-xs font-bold text-voxel-300 mb-2">
                      MOST POPULAR
                    </span>
                  )}

                  <div
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${tier.gradient} mb-3`}
                  >
                    <tier.icon className="w-5 h-5 text-white" />
                  </div>

                  <h3 className="text-lg font-bold text-foreground">{tier.name}</h3>

                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-2xl font-extrabold text-foreground">{tier.price}</span>
                    {tier.period && (
                      <span className="text-sm text-muted">{tier.period}</span>
                    )}
                  </div>

                  <ul className="space-y-2 mb-6 flex-1">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-voxel-400 mt-0.5 shrink-0" />
                        <span className="text-sm text-muted">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className="w-full"
                    variant={tier.popular ? "sparkle" : "secondary"}
                  >
                    {tier.price === "$0" ? "Join Free" : "Subscribe"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Digital Products */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            Digital <span className="gradient-text-blue">Products</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {products.map((product) => (
              <Card key={product.name} sparkle className="p-5 hover:scale-[1.01] transition-transform">
                <CardContent className="p-0">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-surface flex items-center justify-center text-2xl shrink-0">
                      {product.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-foreground text-sm mb-1">
                        {product.name}
                      </h3>
                      <p className="text-xs text-muted mb-2 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-extrabold gradient-text">
                          {product.price}
                        </span>
                        <span className="text-xs text-muted">
                          {product.sales} sales
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="secondary" size="sm">
                    <Package className="w-4 h-4" />
                    Buy Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Tip Jar */}
        <section>
          <Card glow="magenta" className="p-6 max-w-lg mx-auto">
            <CardContent className="p-0 text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-500 to-magenta-500 mb-4 shadow-lg">
                <Gift className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Tip Jar
              </h2>
              <p className="text-sm text-muted mb-6">
                Show your support with a one-time tip. Every bit helps keep the
                content flowing!
              </p>

              <div className="flex flex-wrap gap-2 justify-center mb-4">
                {tipAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => {
                      setSelectedTip(amount);
                      setCustomTip("");
                    }}
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      selectedTip === amount
                        ? "bg-gradient-to-r from-voxel-600 to-magenta-500 text-white shadow-lg shadow-voxel-600/25"
                        : "bg-surface border border-card-border text-muted hover:border-voxel-600/30"
                    }`}
                  >
                    ${amount}
                  </button>
                ))}
              </div>

              <div className="relative mb-4">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  type="number"
                  value={customTip}
                  onChange={(e) => {
                    setCustomTip(e.target.value);
                    setSelectedTip(null);
                  }}
                  placeholder="Custom amount"
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-surface border border-card-border text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-voxel-600/50"
                />
              </div>

              <Button className="w-full" size="lg" variant="sparkle">
                <Heart className="w-4 h-4" />
                Send Tip
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Testimonials */}
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            What <span className="gradient-text">Subscribers</span> Say
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {testimonials.map((t) => (
              <Card key={t.name} sparkle className="p-5">
                <CardContent className="p-0">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted leading-relaxed mb-3">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      {t.name}
                    </span>
                    <span className="text-xs px-2 py-1 rounded-md bg-voxel-600/10 text-voxel-300">
                      {t.tier}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
