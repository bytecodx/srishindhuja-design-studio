import { NextResponse } from "next/server";
import { getDbCategories, getDbProducts } from "@/lib/products";

export async function GET() {
  const [categories, products] = await Promise.all([
    getDbCategories(),
    getDbProducts(),
  ]);
  return NextResponse.json(
    { categories, products },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
