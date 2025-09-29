import { supabase } from "./supabase";

// Obtener todos los cargos
export async function obtenerCargos() {
  try {
    const { data, error } = await supabase
      .from("cargos")
      .select("id, cargo, sueldo")
      .order("id", { ascending: true });
    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

// Crear un nuevo cargo
export async function crearCargo(cargo) {
  try {
    const { data, error } = await supabase
      .from("cargos")
      .insert([cargo])
      .select("id, cargo, sueldo");
    if (error) throw error;
    return { data: data[0], error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

// Actualizar un cargo
export async function actualizarCargo(id, cargo) {
  try {
    const { data, error } = await supabase
      .from("cargos")
      .update(cargo)
      .eq("id", id)
      .select("id, cargo, sueldo");
    if (error) throw error;
    return { data: data[0], error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

// Eliminar un cargo
export async function eliminarCargo(id) {
  try {
    const { error } = await supabase.from("cargos").delete().eq("id", id);
    if (error) throw error;
    return { error: null };
  } catch (error) {
    return { error: error.message };
  }
}