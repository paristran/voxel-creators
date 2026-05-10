export async function GET() {
  const subscribers = {
    total: 12400,
    growthPercent: 7.3,
    newThisMonth: 847,
    churnRate: 2.1,
    tiers: [
      { name: "Free", count: 8900, percent: 71.8 },
      { name: "Supporter", count: 2800, percent: 22.6 },
      { name: "VIP", count: 700, percent: 5.6 },
    ],
    recentSubscribers: [
      { name: "Carlo M.", tier: "VIP", date: "2026-03-28", country: "PH" },
      { name: "Anh T.", tier: "Supporter", date: "2026-03-28", country: "VN" },
      { name: "Budi S.", tier: "VIP", date: "2026-03-27", country: "ID" },
      { name: "Natcha P.", tier: "Supporter", date: "2026-03-27", country: "TH" },
      { name: "Li Wei", tier: "Free", date: "2026-03-27", country: "SG" },
      { name: "Maria L.", tier: "Supporter", date: "2026-03-26", country: "PH" },
      { name: "Huy N.", tier: "Free", date: "2026-03-26", country: "VN" },
      { name: "Dewi R.", tier: "VIP", date: "2026-03-25", country: "ID" },
      { name: "Korn J.", tier: "Supporter", date: "2026-03-25", country: "TH" },
      { name: "Ryan C.", tier: "Free", date: "2026-03-24", country: "PH" },
    ],
    demographics: {
      countries: [
        { country: "Philippines", percent: 38 },
        { country: "Indonesia", percent: 28 },
        { country: "Vietnam", percent: 18 },
        { country: "Thailand", percent: 10 },
        { country: "Singapore", percent: 6 },
      ],
    },
    monthlyGrowth: [
      { month: "Oct 2025", total: 8200 },
      { month: "Nov 2025", total: 9100 },
      { month: "Dec 2025", total: 9800 },
      { month: "Jan 2026", total: 10400 },
      { month: "Feb 2026", total: 11500 },
      { month: "Mar 2026", total: 12400 },
    ],
  };

  return Response.json(subscribers);
}
