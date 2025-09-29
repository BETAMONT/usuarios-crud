"use client";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import TablaCargos from "@/components/TablaCargos";
import FormularioCargo from "@/components/FormularioCargo";
import DialogoConfirmacion from "@/components/DialogoConfirmacion";
import {
  obtenerCargos,
  crearCargo,
  actualizarCargo,
  eliminarCargo,
} from "@/lib/cargos";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import Navbar from "@/components/Navbar";

export default function CargosPage() {
  const [cargos, setCargos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [modalFormulario, setModalFormulario] = useState(false);
  const [modalConfirmacion, setModalConfirmacion] = useState(false);
  const [cargoEditando, setCargoEditando] = useState(null);
  const [cargoEliminando, setCargoEliminando] = useState(null);

  useEffect(() => {
    cargarCargos();
  }, []);

  const cargarCargos = async () => {
    setIsLoading(true);
    const { data, error } = await obtenerCargos();
    if (error) {
      toast.error("Error al cargar cargos: " + error);
    } else {
      setCargos(data || []);
    }
    setIsLoading(false);
  };

  const handleNuevoCargo = () => {
    setCargoEditando(null);
    setModalFormulario(true);
  };

  const handleEditarCargo = (cargo) => {
    setCargoEditando(cargo);
    setModalFormulario(true);
  };

  const handleEliminarCargo = (cargo) => {
    setCargoEliminando(cargo);
    setModalConfirmacion(true);
  };

  const handleSubmitFormulario = async (datosCargo) => {
    setIsSubmitting(true);
    let result;
    if (cargoEditando) {
      result = await actualizarCargo(cargoEditando.id, datosCargo);
    } else {
      result = await crearCargo(datosCargo);
    }
    if (result.error) {
      toast.error(
        cargoEditando
          ? "Error al actualizar cargo: " + result.error
          : "Error al crear cargo: " + result.error
      );
    } else {
      toast.success(
        cargoEditando
          ? "Cargo actualizado correctamente"
          : "Cargo creado correctamente"
      );
      setModalFormulario(false);
      cargarCargos();
    }
    setIsSubmitting(false);
  };

  const handleConfirmarEliminacion = async () => {
    if (!cargoEliminando) return;
    setIsSubmitting(true);
    const result = await eliminarCargo(cargoEliminando.id);
    if (result.error) {
      toast.error("Error al eliminar cargo: " + result.error);
    } else {
      toast.success("Cargo eliminado correctamente");
      setModalConfirmacion(false);
      setCargoEliminando(null);
      cargarCargos();
    }
    setIsSubmitting(false);
  };

  const cerrarModalFormulario = () => {
    if (!isSubmitting) {
      setModalFormulario(false);
      setCargoEditando(null);
    }
  };

  const cerrarModalConfirmacion = () => {
    if (!isSubmitting) {
      setModalConfirmacion(false);
      setCargoEliminando(null);
    }
  };

  return (
    <main className="container mx-auto py-8 px-4">
      <Navbar />
      <div className="space-y-6 pt-20">
        <TablaCargos
          cargos={cargos}
          onNew={handleNuevoCargo}
          onEdit={handleEditarCargo}
          onDelete={handleEliminarCargo}
          isLoading={isLoading}
        />
      </div>
      {/* Modal de formulario */}
      <Dialog open={modalFormulario} onOpenChange={cerrarModalFormulario}>
        <DialogContent className="sm:max-w-md neon-dialog">
          <DialogHeader>
            <DialogTitle>
              {cargoEditando ? "Editar Cargo" : "Nuevo Cargo"}
            </DialogTitle>
          </DialogHeader>
          <FormularioCargo
            cargo={cargoEditando}
            onSubmit={handleSubmitFormulario}
            onCancel={cerrarModalFormulario}
            isLoading={isSubmitting}
          />
        </DialogContent>
      </Dialog>
      {/* Modal de confirmación para eliminar */}
      <DialogoConfirmacion
        open={modalConfirmacion}
        onOpenChange={setModalConfirmacion}
        onConfirm={handleConfirmarEliminacion}
        title="Eliminar Cargo"
        description={
          cargoEliminando
            ? `¿Estás seguro de que deseas eliminar el cargo "${cargoEliminando.cargo}"?`
            : ""
        }
        confirmText="Eliminar"
        cancelText="Cancelar"
        isDestructive={true}
        isLoading={isSubmitting}
      />
    </main>
  );
}