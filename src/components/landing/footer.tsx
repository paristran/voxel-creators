"use client";

import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "API", href: "#" },
    { label: "Integrations", href: "#" },
  ],
  Creators: [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Storefront", href: "/storefront" },
    { label: "Earnings", href: "/earnings" },
    { label: "Products", href: "/products" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
  Legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Cookies", href: "#" },
  ],
};

const countries = ["Philippines", "Indonesia", "Vietnam", "Thailand", "Singapore"];

export default function Footer() {
  return (
    <footer className="border-t border-card-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-voxel-600 to-magenta-500">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text">Voxel</span>
            </Link>
            <p className="text-sm text-muted mb-4 max-w-xs">
              Turn your creativity into income. The all-in-one monetization platform
              for Southeast Asian creators.
            </p>
            <div className="flex flex-wrap gap-2">
              {countries.map((country) => (
                <span
                  key={country}
                  className="text-xs px-2 py-1 rounded-md bg-surface text-muted"
                >
                  {country}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-foreground mb-3">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted hover:text-voxel-300 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Voxel. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Made with{" "}
            <span className="text-voxel-400">&#9829;</span> for Southeast Asian
            creators
          </p>
        </div>
      </div>
    </footer>
  );
}
