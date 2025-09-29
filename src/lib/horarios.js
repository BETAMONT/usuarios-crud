import { supabase } from "./supabase";

// Obtener horario estándar (puedes ajustar para varios horarios)
export async function obtenerHorario() {
  const { data, error } = await supabase
    .from("horarios")
    .select("id, hora_ingreso, hora_salida")
    .order("id", { ascending: true })
    .limit(1)
    .single();
  return { data, error };
}