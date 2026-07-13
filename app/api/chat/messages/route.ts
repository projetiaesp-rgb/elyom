import { NextResponse } from "next/server";
import { supabase } from "../../../../src/lib/supabase";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const agent = searchParams.get("agent") ?? "default";

  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .eq("conversation_id", agent)
    .order("created_at", { ascending: true });

  if (error) {
    console.error(error);
    return NextResponse.json([]);
  }

  return NextResponse.json(data);
}