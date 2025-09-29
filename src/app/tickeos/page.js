"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import ComboBoxUsuarios from "@/components/ComboBoxUsuarios";
import TablaTickeos from "@/components/TablaTickeos";
import { obtenerTickeos } from "@/lib/tickeos";
import { obtenerHorario } from "@/lib/horarios";

export default function TickeosPage() {
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState("");
  const [tickeos, setTickeos] = useState([]);
  const [horaIngreso, setHoraIngreso] = useState("08:00:00");
  const [horaSalida, setHoraSalida] = useState("17:00:00");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    obtenerHorario().then(({ data }) => {
      if (data?.hora_ingreso) setHoraIngreso(data.hora_ingreso);
      if (data?.hora_salida) setHoraSalida(data.hora_salida);
    });
  }, []);

  useEffect(() => {
    setIsLoading(true);
    obtenerTickeos({ id_usuario: usuarioSeleccionado || null }).then(({ data }) => {
      setTickeos(data || []);
      setIsLoading(false);
    });
  }, [usuarioSeleccionado]);

  return (
    <main className="container mx-auto py-8 px-4">
      <Navbar />
      <div className="space-y-6 pt-20">
        <h1 className="text-3xl font-bold tracking-tight text-center">
          Control de Tickeos
        </h1>
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="flex-1">
            <label className="block mb-2 font-semibold">Filtrar por usuario:</label>
            <ComboBoxUsuarios value={usuarioSeleccionado} onChange={setUsuarioSeleccionado} />
          </div>
          <div className="flex-1 text-right">
            <span className="font-semibold">Hora de ingreso estándar: </span>
            <span className="text-green-400">{horaIngreso}</span>
            <span className="ml-6 font-semibold">Hora de salida estándar: </span>
            <span className="text-blue-400">{horaSalida}</span>
          </div>
        </div>
        <div className="mt-6">
          {isLoading ? (
            <div className="text-center">Cargando...</div>
          ) : (
            <TablaTickeos tickeos={tickeos} horaIngreso={horaIngreso} horaSalida={horaSalida} />
          )}
        </div>
      </div>
    </main>
  );
}