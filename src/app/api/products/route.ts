import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { demoProducts } from "@/lib/catalog";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || undefined;
  try {
    const products = await prisma.product.findMany({
      where: { active: true, ...(category ? { category: { slug: category } } : {}) },
      include: { category: true, variants: { select: { size: true, color: true, stock: true } } },
      orderBy: { createdAt: "desc" }
    });
    return NextResponse.json({ products, demo: false });
  } catch {
    const products = demoProducts.filter((product) => !category || product.category.slug === category);
    return NextResponse.json({ products, demo: true });
  }
}
