import { supabase } from "@/lib/supabase";

export async function createMission(
  employee: string,
  title: string,
  objective: string,
  priority: "low" | "normal" | "high" = "normal"
) {
  const { data, error } = await supabase
    .from("missions")
    .insert({
      employee,
      title,
      objective,
      priority,
      status: "pending",
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}