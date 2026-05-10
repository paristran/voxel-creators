export async function GET() {
  const earningsData = {
    totalEarnings: 2847,
    lastMonthEarnings: 2150,
    growthPercent: 24.3,
    rpm: 12.4,
    cpm: 8.7,
    averagePerSubscriber: 0.23,
    monthlyBreakdown: [
      { month: "Jul 2025", earnings: 820, tips: 245, subs: 380, products: 145, brands: 50 },
      { month: "Aug 2025", earnings: 1050, tips: 310, subs: 420, products: 250, brands: 70 },
      { month: "Sep 2025", earnings: 1240, tips: 380, subs: 490, products: 290, brands: 80 },
      { month: "Oct 2025", earnings: 1680, tips: 520, subs: 650, products: 380, brands: 130 },
      { month: "Nov 2025", earnings: 2100, tips: 680, subs: 780, products: 470, brands: 170 },
      { month: "Dec 2025", earnings: 2480, tips: 810, subs: 890, products: 550, brands: 230 },
      { month: "Jan 2026", earnings: 2150, tips: 700, subs: 790, products: 460, brands: 200 },
      { month: "Feb 2026", earnings: 2580, tips: 840, subs: 950, products: 530, brands: 260 },
      { month: "Mar 2026", earnings: 2847, tips: 945, subs: 1140, products: 512, brands: 250 },
    ],
    revenueBreakdown: {
      tips: 945,
      subscriptions: 1140,
      products: 512,
      brandDeals: 250,
    },
    recentPayouts: [
      { id: "PAY-001", date: "2026-03-28", amount: 845, method: "GCash", status: "completed" },
      { id: "PAY-002", date: "2026-03-14", amount: 620, method: "Bank Transfer", status: "completed" },
      { id: "PAY-003", date: "2026-02-28", amount: 930, method: "GCash", status: "completed" },
      { id: "PAY-004", date: "2026-02-14", amount: 510, method: "PayPal", status: "completed" },
      { id: "PAY-005", date: "2026-01-28", amount: 780, method: "Bank Transfer", status: "completed" },
    ],
    wallets: [
      { currency: "USD", balance: 1284.5, symbol: "$" },
      { currency: "PHP", balance: 45280, symbol: "₱" },
      { currency: "IDR", balance: 1250000, symbol: "Rp" },
      { currency: "VND", balance: 3800000, symbol: "₫" },
    ],
  };

  return Response.json(earningsData);
}
