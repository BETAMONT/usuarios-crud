import { supabase } from "./supabase";

// Obtener tickeos con usuario y horario
export async function obtenerTickeos({ id_usuario = null, fecha = null }) {
  let query = supabase
    .from("tickeos")
    .select("id, fecha, hora, tipo, usuarios(id, nombre, username), id_usuario")
    .order("fecha", { ascending: false })
    .order("hora", { ascending: false });

  if (id_usuario) query = query.eq("id_usuario", id_usuario);
  if (fecha) query = query.eq("fecha", fecha);

  const { data, error } = await query;
  return { data, error };
}