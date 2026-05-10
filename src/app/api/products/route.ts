export async function GET() {
  const products = [
    {
      id: "prod_001",
      name: "Lightroom Preset Pack",
      description: "20+ mobile & desktop presets for that aesthetic Manila vibe",
      price: 12,
      type: "preset_pack",
      sales: 247,
      revenue: 2964,
      views: 5200,
      rating: 4.8,
      status: "active",
      createdAt: "2025-11-15",
    },
    {
      id: "prod_002",
      name: "Content Creator Starter Kit",
      description: "Templates, planning sheets, and guides for new creators",
      price: 19,
      type: "template",
      sales: 183,
      revenue: 3477,
      views: 3800,
      rating: 4.9,
      status: "active",
      createdAt: "2025-10-22",
    },
    {
      id: "prod_003",
      name: "Video Editing Masterclass",
      description: "Complete course on editing viral TikTok and Reels content",
      price: 29,
      type: "course",
      sales: 94,
      revenue: 2726,
      views: 2100,
      rating: 4.7,
      status: "active",
      createdAt: "2025-12-01",
    },
    {
      id: "prod_004",
      name: "Beauty Brand Contact List",
      description: "50+ verified brand contacts for PH beauty creators",
      price: 8,
      type: "digital_download",
      sales: 412,
      revenue: 3296,
      views: 7400,
      rating: 4.6,
      status: "active",
      createdAt: "2025-09-10",
    },
    {
      id: "prod_005",
      name: "Lo-fi Sample Pack Vol. 1",
      description: "50 original lo-fi samples and loops royalty-free",
      price: 15,
      type: "digital_download",
      sales: 67,
      revenue: 1005,
      views: 1300,
      rating: 4.5,
      status: "active",
      createdAt: "2026-01-18",
    },
    {
      id: "prod_006",
      name: "Creator Economy eBook",
      description: "How to build a sustainable creative business in Southeast Asia",
      price: 9,
      type: "ebook",
      sales: 0,
      revenue: 0,
      views: 0,
      rating: 0,
      status: "draft",
      createdAt: "2026-03-25",
    },
  ];

  return Response.json({ products, total: products.length });
}

export async function POST(request: Request) {
  const body = await request.json();

  const newProduct = {
    id: `prod_${Date.now()}`,
    name: body.name || "Untitled Product",
    description: body.description || "",
    price: body.price || 0,
    type: body.type || "digital_download",
    sales: 0,
    revenue: 0,
    views: 0,
    rating: 0,
    status: "draft",
    createdAt: new Date().toISOString().split("T")[0],
  };

  return Response.json({ product: newProduct }, { status: 201 });
}
