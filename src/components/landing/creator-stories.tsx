"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Star,
  TrendingUp,
  DollarSign,
  Users,
  MapPin,
  Quote,
} from "lucide-react";

const creators = [
  {
    name: "Maria Santos",
    handle: "@mayacreates",
    type: "TikTok Creator",
    country: "Philippines",
    flag: "🇵🇭",
    avatar: "MS",
    earnings: "$2,847",
    earningsGrowth: "+34%",
    subscribers: "12.4K",
    testimonial:
      "Voxel changed everything for me. I went from making $50/month on brand deals to earning $2,800+ consistently. The multi-currency support means my PH fans can tip via GCash instantly.",
    content: "Lifestyle & Beauty",
    gradient: "from-voxel-600 to-magenta-500",
    revenueSplit: { tips: 35, subs: 40, products: 15, brands: 10 },
  },
  {
    name: "Rizky Pratama",
    handle: "@rizkyart",
    type: "Illustrator",
    country: "Indonesia",
    flag: "🇮🇩",
    avatar: "RP",
    earnings: "$4,210",
    earningsGrowth: "+28%",
    subscribers: "8.7K",
    testimonial:
      "Selling my illustration presets and templates on Voxel was a game-changer. The platform handles Dana and OVO payments seamlessly. My Indonesian fans love the local payment options.",
    content: "Digital Art & Illustration",
    gradient: "from-electric-500 to-voxel-600",
    revenueSplit: { tips: 15, subs: 25, products: 50, brands: 10 },
  },
  {
    name: "Nguyen Thi Linh",
    handle: "@linhbeats",
    type: "Music Producer",
    country: "Vietnam",
    flag: "🇻🇳",
    avatar: "LH",
    earnings: "$1,930",
    earningsGrowth: "+22%",
    subscribers: "5.2K",
    testimonial:
      "As a lo-fi beat producer, Voxel lets me sell sample packs and get monthly subscribers. MoMo integration is clutch. Revenue doubled in just 3 months after switching from Patreon.",
    content: "Lo-fi Beats & Samples",
    gradient: "from-magenta-500 to-pink-500",
    revenueSplit: { tips: 20, subs: 30, products: 35, brands: 15 },
  },
];

export default function CreatorStories() {
  return (
    <section id="creators" className="relative py-24 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-voxel-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-magenta-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-magenta-500/10 border border-magenta-500/20 mb-4">
            <Star className="w-4 h-4 text-magenta-400" />
            <span className="text-xs font-medium text-magenta-300">
              Creator Stories
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            Real <span className="gradient-text">Earnings</span>, Real{" "}
            <span className="gradient-text-blue">Creators</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Hear from creators across Southeast Asia who are building sustainable
            income on Voxel.
          </p>
        </div>

        {/* Creator cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {creators.map((creator) => (
            <Card
              key={creator.name}
              sparkle
              className="group p-6 hover:scale-[1.02] transition-transform duration-300"
            >
              <CardContent className="p-0">
                {/* Creator header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${creator.gradient} text-white font-bold text-sm shadow-lg`}
                  >
                    {creator.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-foreground text-sm">
                        {creator.name}
                      </h3>
                      <span className="text-sm">{creator.flag}</span>
                    </div>
                    <p className="text-xs text-muted">{creator.handle}</p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  <span className="text-xs px-2 py-1 rounded-md bg-surface text-muted">
                    {creator.type}
                  </span>
                  <span className="text-xs px-2 py-1 rounded-md bg-surface text-muted">
                    {creator.content}
                  </span>
                  <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-surface text-muted">
                    <MapPin className="w-3 h-3" />
                    {creator.country}
                  </span>
                </div>

                {/* Earnings highlight */}
                <div className="flex items-center gap-4 mb-4 p-3 rounded-xl bg-surface/50 border border-card-border">
                  <div>
                    <p className="text-xs text-muted">Monthly Earnings</p>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-extrabold gradient-text">
                        {creator.earnings}
                      </span>
                      <span className="flex items-center gap-0.5 text-xs font-medium text-green-400">
                        <TrendingUp className="w-3 h-3" />
                        {creator.earningsGrowth}
                      </span>
                    </div>
                  </div>
                  <div className="ml-auto text-right">
                    <p className="text-xs text-muted">Subscribers</p>
                    <div className="flex items-center gap-1 text-sm font-semibold text-foreground">
                      <Users className="w-4 h-4 text-voxel-400" />
                      {creator.subscribers}
                    </div>
                  </div>
                </div>

                {/* Revenue breakdown mini bar */}
                <div className="mb-4">
                  <p className="text-xs text-muted mb-2">Revenue Breakdown</p>
                  <div className="flex h-2 rounded-full overflow-hidden bg-surface">
                    <div
                      className="bg-voxel-500"
                      style={{ width: `${creator.revenueSplit.tips}%` }}
                    />
                    <div
                      className="bg-magenta-500"
                      style={{ width: `${creator.revenueSplit.subs}%` }}
                    />
                    <div
                      className="bg-electric-500"
                      style={{ width: `${creator.revenueSplit.products}%` }}
                    />
                    <div
                      className="bg-amber-500"
                      style={{ width: `${creator.revenueSplit.brands}%` }}
                    />
                  </div>
                  <div className="flex gap-3 mt-2">
                    <span className="text-[10px] text-muted flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-voxel-500" />
                      Tips {creator.revenueSplit.tips}%
                    </span>
                    <span className="text-[10px] text-muted flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-magenta-500" />
                      Subs {creator.revenueSplit.subs}%
                    </span>
                    <span className="text-[10px] text-muted flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-electric-500" />
                      Products {creator.revenueSplit.products}%
                    </span>
                  </div>
                </div>

                {/* Testimonial */}
                <div className="relative p-3 rounded-xl bg-surface/30 border border-card-border">
                  <Quote className="w-4 h-4 text-voxel-600/30 absolute top-2 left-2" />
                  <p className="text-xs text-muted leading-relaxed pl-4">
                    {creator.testimonial}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
