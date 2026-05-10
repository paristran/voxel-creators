"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  FileText,
  Users,
  DollarSign,
  Handshake,
  Settings,
  Plus,
  Share2,
  TrendingUp,
  TrendingDown,
  Heart,
  CreditCard,
  Package,
  Bell,
  ChevronRight,
  Wallet,
  ArrowUpRight,
  Sparkles,
  Menu,
  X,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const earningsData = [
  { day: "Mon", earnings: 45 },
  { day: "Tue", earnings: 62 },
  { day: "Wed", earnings: 38 },
  { day: "Thu", earnings: 91 },
  { day: "Fri", earnings: 78 },
  { day: "Sat", earnings: 124 },
  { day: "Sun", earnings: 105 },
];

const recentTips = [
  { name: "Juan D.", amount: "$5.00", message: "Love your content!", time: "2m ago", country: "PH" },
  { name: "Sari N.", amount: "$3.00", message: "Amazing work!", time: "15m ago", country: "ID" },
  { name: "Minh T.", amount: "$10.00", message: "Keep it up!", time: "1h ago", country: "VN" },
  { name: "Alex W.", amount: "$2.00", message: "", time: "2h ago", country: "SG" },
  { name: "Ploy K.", amount: "$7.50", message: "Best creator!", time: "3h ago", country: "TH" },
];

const contentPerformance = [
  { title: "Morning Routine in Manila", type: "Video", views: "24.5K", revenue: "$128" },
  { title: "Digital Art Process", type: "Timelapse", views: "18.2K", revenue: "$95" },
  { title: "Procreate Brush Pack", type: "Product", views: "3.1K", revenue: "$247" },
  { title: "Q&A Livestream", type: "Live", views: "8.7K", revenue: "$67" },
];

const sidebarLinks = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard", active: true },
  { icon: FileText, label: "Content", href: "/dashboard", active: false },
  { icon: Users, label: "Subscribers", href: "/dashboard", active: false },
  { icon: DollarSign, label: "Earnings", href: "/earnings", active: false },
  { icon: Handshake, label: "Brand Deals", href: "/dashboard", active: false },
  { icon: Settings, label: "Settings", href: "/dashboard", active: false },
];

const wallets = [
  { currency: "PHP", balance: 45280, symbol: "₱" },
  { currency: "IDR", balance: 1250000, symbol: "Rp" },
  { currency: "VND", balance: 3800000, symbol: "₫" },
];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-card-border rounded-xl p-3 shadow-xl">
        <p className="text-xs text-muted">{label}</p>
        <p className="text-sm font-bold gradient-text">${payload[0].value}</p>
      </div>
    );
  }
  return null;
}

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-card-border bg-card/50 p-4">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8 px-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-voxel-600 to-magenta-500 shadow-lg shadow-voxel-600/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold gradient-text">Voxel</span>
        </div>

        {/* Nav links */}
        <nav className="flex-1 space-y-1">
          {sidebarLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                link.active
                  ? "bg-voxel-600/10 text-voxel-300 font-medium"
                  : "text-muted hover:text-foreground hover:bg-surface"
              }`}
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Profile */}
        <div className="border-t border-card-border pt-4 mt-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-voxel-600 to-magenta-500 flex items-center justify-center text-white text-xs font-bold">
              MC
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Maya Cruz</p>
              <p className="text-xs text-muted">@mayacreates</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-card border-r border-card-border p-4 animate-slide-up">
            <div className="flex items-center justify-between mb-8 px-2">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-voxel-600 to-magenta-500">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold gradient-text">Voxel</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="text-muted">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="space-y-1">
              {sidebarLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm ${
                    link.active
                      ? "bg-voxel-600/10 text-voxel-300 font-medium"
                      : "text-muted hover:text-foreground hover:bg-surface"
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-40 border-b border-card-border bg-background/80 backdrop-blur-xl px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden text-muted"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-xl font-bold text-foreground">Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-xl hover:bg-surface transition-colors">
                <Bell className="w-5 h-5 text-muted" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-voxel-500 rounded-full" />
              </button>
              <Link href="/storefront">
                <Button size="sm" variant="secondary">
                  <Share2 className="w-4 h-4" />
                  View Storefront
                </Button>
              </Link>
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-8 space-y-6">
          {/* Quick actions */}
          <div className="flex flex-wrap gap-3">
            <Button size="sm">
              <Plus className="w-4 h-4" />
              New Post
            </Button>
            <Link href="/products">
              <Button size="sm" variant="secondary">
                <Package className="w-4 h-4" />
                New Product
              </Button>
            </Link>
            <Button size="sm" variant="secondary">
              <Share2 className="w-4 h-4" />
              Share Link
            </Button>
          </div>

          {/* Stats cards row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Total Earnings */}
            <Card sparkle glow="purple">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted">Total Earnings</span>
                  <DollarSign className="w-4 h-4 text-voxel-400" />
                </div>
                <p className="text-2xl font-extrabold gradient-text">$2,847</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-green-400" />
                  <span className="text-xs text-green-400 font-medium">+24% this month</span>
                </div>
              </CardContent>
            </Card>

            {/* Subscribers */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted">Subscribers</span>
                  <Users className="w-4 h-4 text-magenta-400" />
                </div>
                <p className="text-2xl font-extrabold text-foreground">12.4K</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-green-400" />
                  <span className="text-xs text-green-400 font-medium">+847 this month</span>
                </div>
              </CardContent>
            </Card>

            {/* RPM */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted">RPM</span>
                  <TrendingUp className="w-4 h-4 text-electric-400" />
                </div>
                <p className="text-2xl font-extrabold text-foreground">$12.40</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3 text-green-400" />
                  <span className="text-xs text-green-400 font-medium">+$2.10 vs last month</span>
                </div>
              </CardContent>
            </Card>

            {/* CPM */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted">Engagement Rate</span>
                  <Heart className="w-4 h-4 text-pink-400" />
                </div>
                <p className="text-2xl font-extrabold text-foreground">8.7%</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingDown className="w-3 h-3 text-red-400" />
                  <span className="text-xs text-red-400 font-medium">-0.3% vs last month</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main content grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Earnings chart */}
            <Card className="lg:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Earnings This Week</CardTitle>
                  <span className="text-xs text-muted">Last 7 days</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={earningsData}>
                      <defs>
                        <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#d946ef" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" />
                      <XAxis
                        dataKey="day"
                        stroke="#a1a1aa"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis
                        stroke="#a1a1aa"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(v) => `$${v}`}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="earnings"
                        stroke="#8b5cf6"
                        strokeWidth={2}
                        fill="url(#earningsGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Multi-currency wallet */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Wallet</CardTitle>
                  <Wallet className="w-4 h-4 text-voxel-400" />
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {/* USD balance */}
                <div className="p-3 rounded-xl bg-gradient-to-r from-voxel-600/10 to-magenta-500/10 border border-voxel-600/20">
                  <p className="text-xs text-muted mb-1">USD Balance</p>
                  <p className="text-xl font-extrabold gradient-text">$1,284.50</p>
                </div>

                {/* Local currency wallets */}
                {wallets.map((w) => (
                  <div
                    key={w.currency}
                    className="flex items-center justify-between p-3 rounded-xl bg-surface border border-card-border"
                  >
                    <div>
                      <p className="text-xs text-muted">{w.currency}</p>
                      <p className="text-sm font-semibold text-foreground">
                        {w.symbol}{w.balance.toLocaleString()}
                      </p>
                    </div>
                    <Button size="sm" variant="ghost" className="text-xs">
                      Withdraw
                    </Button>
                  </div>
                ))}

                <Button className="w-full" variant="secondary" size="sm">
                  <CreditCard className="w-4 h-4" />
                  Withdraw All
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Bottom section: Tips + Content */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent tips */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Recent Tips</CardTitle>
                  <Heart className="w-4 h-4 text-pink-400" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentTips.map((tip, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface/50 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-voxel-600/30 to-magenta-500/30 flex items-center justify-center text-xs font-bold text-voxel-300">
                        {tip.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-foreground truncate">
                            {tip.name}
                          </p>
                          <span className="text-xs text-muted">{tip.country}</span>
                        </div>
                        {tip.message && (
                          <p className="text-xs text-muted truncate">{tip.message}</p>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-semibold text-voxel-300">{tip.amount}</p>
                        <p className="text-xs text-muted">{tip.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Content performance */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Content Performance</CardTitle>
                  <FileText className="w-4 h-4 text-electric-400" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {contentPerformance.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface/50 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-surface flex items-center justify-center">
                        <FileText className="w-4 h-4 text-muted" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted">{item.type}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-semibold text-voxel-300">{item.revenue}</p>
                        <p className="text-xs text-muted">{item.views} views</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
