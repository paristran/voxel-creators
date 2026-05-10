"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Plus,
  Package,
  Download,
  BookOpen,
  FileText,
  Image,
  Music,
  Star,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Sparkles,
  Eye,
  MoreVertical,
} from "lucide-react";

const productTypes = [
  { type: "Digital Download", icon: Download, color: "text-voxel-400" },
  { type: "Course", icon: BookOpen, color: "text-magenta-400" },
  { type: "Template", icon: FileText, color: "text-electric-400" },
  { type: "Preset Pack", icon: Image, color: "text-pink-400" },
  { type: "eBook", icon: BookOpen, color: "text-amber-400" },
];

const products = [
  {
    id: 1,
    name: "Lightroom Preset Pack",
    description: "20+ mobile & desktop presets for that aesthetic Manila vibe",
    price: "$12",
    sales: 247,
    revenue: "$2,964",
    type: "Preset Pack",
    icon: Image,
    gradient: "from-voxel-600 to-magenta-500",
    views: "5.2K",
    rating: 4.8,
    status: "Active",
  },
  {
    id: 2,
    name: "Content Creator Starter Kit",
    description: "Templates, planning sheets, and guides for new creators",
    price: "$19",
    sales: 183,
    revenue: "$3,477",
    type: "Template",
    icon: FileText,
    gradient: "from-electric-500 to-cyan-500",
    views: "3.8K",
    rating: 4.9,
    status: "Active",
  },
  {
    id: 3,
    name: "Video Editing Masterclass",
    description: "Complete course on editing viral TikTok and Reels content",
    price: "$29",
    sales: 94,
    revenue: "$2,726",
    type: "Course",
    icon: BookOpen,
    gradient: "from-magenta-500 to-pink-500",
    views: "2.1K",
    rating: 4.7,
    status: "Active",
  },
  {
    id: 4,
    name: "Beauty Brand Contact List",
    description: "50+ verified brand contacts for PH beauty creators",
    price: "$8",
    sales: 412,
    revenue: "$3,296",
    type: "Digital Download",
    icon: Download,
    gradient: "from-amber-500 to-orange-500",
    views: "7.4K",
    rating: 4.6,
    status: "Active",
  },
  {
    id: 5,
    name: "Lo-fi Sample Pack Vol. 1",
    description: "50 original lo-fi samples and loops royalty-free",
    price: "$15",
    sales: 67,
    revenue: "$1,005",
    type: "Digital Download",
    icon: Music,
    gradient: "from-emerald-500 to-teal-500",
    views: "1.3K",
    rating: 4.5,
    status: "Active",
  },
  {
    id: 6,
    name: "Creator Economy eBook",
    description: "How to build a sustainable creative business in Southeast Asia",
    price: "$9",
    sales: 0,
    revenue: "$0",
    type: "eBook",
    icon: BookOpen,
    gradient: "from-zinc-500 to-zinc-400",
    views: "0",
    rating: 0,
    status: "Draft",
  },
];

const totals = {
  products: 6,
  totalSales: 1003,
  totalRevenue: "$13,468",
  avgPrice: "$15.33",
};

export default function ProductsPage() {
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);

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
            <h1 className="text-xl font-bold text-foreground">Digital Products</h1>
          </div>
          <Button variant="sparkle" size="sm">
            <Plus className="w-4 h-4" />
            Create Product
          </Button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8 space-y-6">
        {/* Summary stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Package className="w-5 h-5 text-voxel-400 mx-auto mb-1" />
              <p className="text-2xl font-extrabold text-foreground">{totals.products}</p>
              <p className="text-xs text-muted">Total Products</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <ShoppingCart className="w-5 h-5 text-magenta-400 mx-auto mb-1" />
              <p className="text-2xl font-extrabold text-foreground">{totals.totalSales.toLocaleString()}</p>
              <p className="text-xs text-muted">Total Sales</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <DollarSign className="w-5 h-5 text-electric-400 mx-auto mb-1" />
              <p className="text-2xl font-extrabold gradient-text">{totals.totalRevenue}</p>
              <p className="text-xs text-muted">Total Revenue</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-5 h-5 text-amber-400 mx-auto mb-1" />
              <p className="text-2xl font-extrabold text-foreground">{totals.avgPrice}</p>
              <p className="text-xs text-muted">Avg Price</p>
            </CardContent>
          </Card>
        </div>

        {/* Product types quick filter */}
        <div className="flex flex-wrap gap-2">
          <button className="px-4 py-2 rounded-xl text-sm font-medium bg-voxel-600/10 text-voxel-300 border border-voxel-600/30">
            All Products
          </button>
          {productTypes.map((pt) => (
            <button
              key={pt.type}
              className="px-4 py-2 rounded-xl text-sm font-medium text-muted hover:text-foreground hover:bg-surface transition-colors"
            >
              <pt.icon className={`w-4 h-4 inline mr-1 ${pt.color}`} />
              {pt.type}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Create new card */}
          <Card className="border-dashed border-2 border-voxel-600/20 hover:border-voxel-600/40 transition-colors cursor-pointer group">
            <CardContent className="p-6 flex flex-col items-center justify-center h-full min-h-[260px]">
              <div className="w-14 h-14 rounded-2xl bg-voxel-600/10 flex items-center justify-center mb-4 group-hover:bg-voxel-600/20 transition-colors">
                <Plus className="w-7 h-7 text-voxel-400" />
              </div>
              <p className="font-semibold text-foreground mb-1">Create Product</p>
              <p className="text-xs text-muted text-center">
                Add a new digital product to your store
              </p>
            </CardContent>
          </Card>

          {/* Product cards */}
          {products.map((product) => (
            <Card
              key={product.id}
              sparkle
              className={`group cursor-pointer transition-all duration-300 hover:scale-[1.01] ${
                selectedProduct === product.id ? "ring-2 ring-voxel-600/50" : ""
              }`}
              onClick={() =>
                setSelectedProduct(selectedProduct === product.id ? null : product.id)
              }
            >
              <CardContent className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center shadow-lg`}
                  >
                    <product.icon className="w-5 h-5 text-white" />
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-md font-medium ${
                      product.status === "Active"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-surface text-muted"
                    }`}
                  >
                    {product.status}
                  </span>
                </div>

                {/* Info */}
                <h3 className="font-bold text-foreground text-sm mb-1">{product.name}</h3>
                <p className="text-xs text-muted mb-3 line-clamp-2">
                  {product.description}
                </p>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="text-center p-2 rounded-lg bg-surface">
                    <p className="text-xs text-muted">Price</p>
                    <p className="text-sm font-bold gradient-text">{product.price}</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-surface">
                    <p className="text-xs text-muted">Sales</p>
                    <p className="text-sm font-bold text-foreground">{product.sales}</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-surface">
                    <p className="text-xs text-muted">Revenue</p>
                    <p className="text-sm font-bold text-voxel-300">{product.revenue}</p>
                  </div>
                </div>

                {/* Expanded detail */}
                {selectedProduct === product.id && (
                  <div className="pt-3 border-t border-card-border space-y-2 animate-slide-up">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted">Type</span>
                      <span className="text-foreground">{product.type}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted">Views</span>
                      <span className="text-foreground">{product.views}</span>
                    </div>
                    {product.rating > 0 && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted">Rating</span>
                        <span className="flex items-center gap-1 text-foreground">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          {product.rating}
                        </span>
                      </div>
                    )}
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="secondary" className="flex-1">
                        Edit
                      </Button>
                      <Button size="sm" variant="ghost" className="flex-1">
                        <Eye className="w-4 h-4" />
                        Preview
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
