"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ArrowRight,
  DollarSign,
  Users,
  Play,
  Star,
  TrendingUp,
  Heart,
  Download,
  Sparkles,
} from "lucide-react";
import { formatNumber } from "@/lib/utils";

const creatorCards = [
  {
    name: "Maya",
    type: "TikTok Creator",
    country: "Philippines",
    earnings: "$2,847",
    subscribers: "12.4K",
    content: "Lifestyle & Beauty",
    growth: "+24%",
    avatar: "M",
    gradient: "from-voxel-600 to-magenta-500",
  },
  {
    name: "Rizky",
    type: "Illustrator",
    country: "Indonesia",
    earnings: "$4,210",
    subscribers: "8.7K",
    content: "Digital Art",
    growth: "+31%",
    avatar: "R",
    gradient: "from-electric-500 to-voxel-600",
  },
  {
    name: "Linh",
    type: "Music Producer",
    country: "Vietnam",
    earnings: "$1,930",
    subscribers: "5.2K",
    content: "Lo-fi Beats",
    growth: "+18%",
    avatar: "L",
    gradient: "from-magenta-500 to-pink-500",
  },
];

const stats = [
  { label: "SEA Creators", value: "35M+", icon: Users },
  { label: "Paid Out", value: "$10M+", icon: DollarSign },
  { label: "Rating", value: "4.9★", icon: Star },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-voxel-600/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-magenta-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electric-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="text-center lg:text-left animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-voxel-600/10 border border-voxel-600/20 mb-6">
              <Sparkles className="w-4 h-4 text-voxel-400" />
              <span className="text-xs font-medium text-voxel-300">
                Built for Southeast Asian Creators
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight tracking-tight mb-6">
              Turn Your{" "}
              <span className="gradient-text">Creativity</span>
              <br />
              Into{" "}
              <span className="gradient-text-blue">Income</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              The all-in-one monetization platform for Southeast Asian creators.
              Accept tips, sell products, build subscriptions, and land brand deals.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Link href="/dashboard">
                <Button size="xl" variant="sparkle">
                  Start Earning
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a href="#creators">
                <Button size="xl" variant="outline">
                  <Play className="w-4 h-4" />
                  See Creator Stories
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 justify-center lg:justify-start">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-surface border border-card-border">
                    <stat.icon className="w-5 h-5 text-voxel-400" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Creator Cards */}
          <div className="relative animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="space-y-4">
              {creatorCards.map((creator, idx) => (
                <div
                  key={creator.name}
                  className="animate-float"
                  style={{ animationDelay: `${idx * 2}s` }}
                >
                  <Card sparkle glow={idx === 1 ? "purple" : "none"} className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Avatar */}
                      <div
                        className={`flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${creator.gradient} text-white font-bold text-lg shrink-0 shadow-lg`}
                      >
                        {creator.avatar}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-foreground text-sm">
                            {creator.name}
                          </p>
                          <span className="text-xs text-muted">
                            {creator.country}
                          </span>
                        </div>
                        <p className="text-xs text-muted">
                          {creator.type} &middot; {creator.content}
                        </p>
                      </div>

                      {/* Stats */}
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-sm font-bold text-voxel-300">
                            <DollarSign className="w-3.5 h-3.5" />
                            {creator.earnings}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted">
                            <Users className="w-3 h-3" />
                            {creator.subscribers}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-green-500/10 text-green-400 text-xs font-medium">
                          <TrendingUp className="w-3 h-3" />
                          {creator.growth}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>

            {/* Floating decorative elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-voxel-600/20 rounded-lg animate-sparkle" />
            <div className="absolute top-1/2 -left-6 w-6 h-6 bg-magenta-500/20 rounded-full animate-sparkle" style={{ animationDelay: "0.5s" }} />
            <div className="absolute -bottom-2 right-1/4 w-5 h-5 bg-electric-500/20 rounded-md animate-sparkle" style={{ animationDelay: "1s" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
