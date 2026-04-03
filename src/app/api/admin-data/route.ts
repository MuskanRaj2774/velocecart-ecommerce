import { getLayout, getContent } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const layout = await getLayout();
  const content = await getContent();
  
  return NextResponse.json({ layout, content });
}
