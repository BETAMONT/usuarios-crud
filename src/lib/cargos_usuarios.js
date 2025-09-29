import { supabase } from "./supabase";

// Obtener todos los cargos_usuarios para un cargo específico
export async function obtenerUsuariosPorCargo(id_cargo) {
  try {
    const { data, error } = await supabase
      .from("cargos_usuarios")
      .select("id, fecha_inicio, usuarios(id, nombre, email, username)")
      .eq("id_cargo", id_cargo);
    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

// Asignar un cargo a un usuario
export async function asignarCargoUsuario({ id_usuario, id_cargo, fecha_inicio }) {
  try {
    const { data, error } = await supabase
      .from("cargos_usuarios")
      .insert([{ id_usuario, id_cargo, fecha_inicio }])
      .select("id");
    if (error) throw error;
    return { data: data[0], error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}