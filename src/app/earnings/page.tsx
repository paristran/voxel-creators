"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  DollarSign,
  TrendingUp,
  Calendar,
  Download,
  CreditCard,
  Wallet,
  Sparkles,
  ChevronDown,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const monthlyEarnings = [
  { month: "Jul", earnings: 820 },
  { month: "Aug", earnings: 1050 },
  { month: "Sep", earnings: 1240 },
  { month: "Oct", earnings: 1680 },
  { month: "Nov", earnings: 2100 },
  { month: "Dec", earnings: 2480 },
  { month: "Jan", earnings: 2150 },
  { month: "Feb", earnings: 2580 },
  { month: "Mar", earnings: 2847 },
];

const revenueBreakdown = [
  { name: "Tips", value: 945, color: "#8b5cf6" },
  { name: "Subscriptions", value: 1140, color: "#d946ef" },
  { name: "Products", value: 512, color: "#3b82f6" },
  { name: "Brand Deals", value: 250, color: "#f59e0b" },
];

const payoutHistory = [
  { id: "PAY-001", date: "Mar 28, 2026", amount: "$845.00", method: "GCash", status: "Completed" },
  { id: "PAY-002", date: "Mar 14, 2026", amount: "$620.00", method: "Bank Transfer", status: "Completed" },
  { id: "PAY-003", date: "Feb 28, 2026", amount: "$930.00", method: "GCash", status: "Completed" },
  { id: "PAY-004", date: "Feb 14, 2026", amount: "$510.00", method: "PayPal", status: "Completed" },
  { id: "PAY-005", date: "Jan 28, 2026", amount: "$780.00", method: "Bank Transfer", status: "Completed" },
];

const periods = ["Week", "Month", "Year"];

function CustomBarTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-card-border rounded-xl p-3 shadow-xl">
        <p className="text-xs text-muted">{label}</p>
        <p className="text-sm font-bold gradient-text">${payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
}

function CustomPieTooltip({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-card-border rounded-xl p-3 shadow-xl">
        <p className="text-sm font-bold text-foreground">{payload[0].name}</p>
        <p className="text-sm gradient-text">${payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
}

export default function EarningsPage() {
  const [activePeriod, setActivePeriod] = useState("Month");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-card-border bg-background/80 backdrop-blur-xl px-4 lg:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button size="icon" variant="ghost">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-foreground">Earnings & Analytics</h1>
          </div>
          <Button variant="sparkle" size="sm">
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 space-y-6">
        {/* Total earnings + period selector */}
        <div className="grid sm:grid-cols-3 gap-4">
          <Card sparkle glow="purple" className="sm:col-span-1">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted">Total Earnings</span>
                <DollarSign className="w-5 h-5 text-voxel-400" />
              </div>
              <p className="text-3xl font-extrabold gradient-text">$2,847</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3.5 h-3.5 text-green-400" />
                <span className="text-xs text-green-400 font-medium">+24% vs last month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted">Avg Per Subscriber</span>
                <Wallet className="w-5 h-5 text-magenta-400" />
              </div>
              <p className="text-3xl font-extrabold text-foreground">$0.23</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3.5 h-3.5 text-green-400" />
                <span className="text-xs text-green-400 font-medium">+$0.04 RPM</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted">Pending Payout</span>
                <CreditCard className="w-5 h-5 text-electric-400" />
              </div>
              <p className="text-3xl font-extrabold text-foreground">$432</p>
              <p className="text-xs text-muted mt-1">Next payout: Apr 1</p>
            </CardContent>
          </Card>
        </div>

        {/* Period selector */}
        <div className="flex items-center gap-2">
          {periods.map((period) => (
            <button
              key={period}
              onClick={() => setActivePeriod(period)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activePeriod === period
                  ? "bg-voxel-600/10 text-voxel-300 border border-voxel-600/30"
                  : "text-muted hover:text-foreground hover:bg-surface"
              }`}
            >
              {period}
            </button>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Earnings bar chart */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Monthly Earnings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyEarnings}>
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#d946ef" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e1e2e" />
                    <XAxis
                      dataKey="month"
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
                    <Tooltip content={<CustomBarTooltip />} />
                    <Bar dataKey="earnings" fill="url(#barGradient)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Revenue breakdown pie */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Revenue Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-52 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={revenueBreakdown}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {revenueBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend */}
              <div className="space-y-2">
                {revenueBreakdown.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-muted">{item.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-foreground">
                      ${item.value.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom row: Payout history + Tax + Withdraw */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Payout history */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Payout History</CardTitle>
                <FileText className="w-4 h-4 text-muted" />
              </div>
            </CardHeader>
            <CardContent>
              {/* Table header */}
              <div className="grid grid-cols-4 gap-4 pb-3 border-b border-card-border mb-3">
                <span className="text-xs text-muted font-medium">Date</span>
                <span className="text-xs text-muted font-medium">Amount</span>
                <span className="text-xs text-muted font-medium">Method</span>
                <span className="text-xs text-muted font-medium">Status</span>
              </div>

              {/* Table rows */}
              <div className="space-y-3">
                {payoutHistory.map((payout) => (
                  <div
                    key={payout.id}
                    className="grid grid-cols-4 gap-4 items-center py-2"
                  >
                    <span className="text-sm text-foreground">{payout.date}</span>
                    <span className="text-sm font-semibold text-voxel-300">
                      {payout.amount}
                    </span>
                    <span className="text-sm text-muted">{payout.method}</span>
                    <span className="text-xs px-2 py-1 rounded-md bg-green-500/10 text-green-400 font-medium w-fit">
                      {payout.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Right column: Withdraw + Tax */}
          <div className="space-y-6">
            {/* Withdraw button */}
            <Card glow="blue">
              <CardContent className="p-5">
                <h3 className="text-base font-bold text-foreground mb-3">Withdraw Funds</h3>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Available</span>
                    <span className="font-semibold text-voxel-300">$432.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Pending</span>
                    <span className="text-muted">$0.00</span>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="text-xs text-muted mb-1 block">Withdraw to</label>
                  <div className="flex gap-2">
                    {["GCash", "Bank", "PayPal"].map((method) => (
                      <button
                        key={method}
                        className="flex-1 py-2 rounded-lg text-xs font-medium bg-surface border border-card-border text-muted hover:border-voxel-600/30 transition-colors"
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <Button className="w-full" variant="electric">
                  <ArrowUpRight className="w-4 h-4" />
                  Withdraw Now
                </Button>
              </CardContent>
            </Card>

            {/* Tax estimate */}
            <Card>
              <CardContent className="p-5">
                <h3 className="text-base font-bold text-foreground mb-3">
                  Tax Estimate
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Gross (YTD)</span>
                    <span className="text-foreground">$15,230</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Platform Fees</span>
                    <span className="text-foreground">-$457</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Est. Tax (12%)</span>
                    <span className="text-foreground">-$1,773</span>
                  </div>
                  <div className="border-t border-card-border pt-2 flex justify-between font-bold">
                    <span className="text-muted">Net Estimate</span>
                    <span className="gradient-text">$12,999</span>
                  </div>
                </div>
                <p className="text-xs text-muted mt-3">
                  Tax estimates are approximate. Consult a local tax professional.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
