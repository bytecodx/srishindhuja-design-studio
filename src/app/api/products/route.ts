import { NextResponse } from "next/server";
import { getDbCategories, getDbProducts } from "@/lib/products";

export async function GET() {
  const [categories, products] = await Promise.all([
    getDbCategories(),
    getDbProducts(),
  ]);
  return NextResponse.json({ categories, products });
}
