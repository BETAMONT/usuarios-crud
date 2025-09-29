"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import ComboBoxCargos from "@/components/ComboBoxCargos";
import TablaCargosUsuarios from "@/components/TablaCargosUsuarios";
import FormularioCargoUsuario from "@/components/FormularioCargoUsuario";
import { obtenerUsuariosPorCargo, asignarCargoUsuario } from "@/lib/cargos_usuarios";
import { toast } from "sonner";

export default function CargosUsuariosPage() {
  const [cargoSeleccionado, setCargoSeleccionado] = useState("");
  const [usuarios, setUsuarios] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (cargoSeleccionado) {
      setIsLoading(true);
      obtenerUsuariosPorCargo(cargoSeleccionado).then(({ data }) => {
        setUsuarios(data || []);
        setIsLoading(false);
      });
    } else {
      setUsuarios([]);
    }
  }, [cargoSeleccionado]);

  const handleAsignar = async (form) => {
    setIsLoading(true);
    const { error } = await asignarCargoUsuario(form);
    if (error) {
      toast.error("Error al asignar cargo: " + error);
    } else {
      toast.success("Cargo asignado correctamente");
      if (cargoSeleccionado === form.id_cargo) {
        // Refresca la tabla si el cargo coincide con el filtro actual
        obtenerUsuariosPorCargo(cargoSeleccionado).then(({ data }) => setUsuarios(data || []));
      }
    }
    setIsLoading(false);
  };

  return (
    <main className="container mx-auto py-8 px-4">
      <Navbar />
      <div className="flex flex-col md:flex-row gap-8 pt-20">
        <section className="flex-1">
          <h2 className="text-xl font-bold mb-4">Buscar usuarios por cargo</h2>
          <ComboBoxCargos value={cargoSeleccionado} onChange={setCargoSeleccionado} />
          <div className="mt-4">
            {isLoading ? (
              <div className="text-center">Cargando...</div>
            ) : (
              <TablaCargosUsuarios usuarios={usuarios} />
            )}
          </div>
        </section>
        <section className="flex-1">
          <h2 className="text-xl font-bold mb-4">Asignar cargo a usuario</h2>
          <FormularioCargoUsuario onSubmit={handleAsignar} isLoading={isLoading} />
        </section>
      </div>
    </main>
  );
}