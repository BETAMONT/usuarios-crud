"use client";
import { useEffect, useState } from "react";
import { obtenerCargos } from "@/lib/cargos";

export default function ComboBoxCargos({ value, onChange }) {
  const [cargos, setCargos] = useState([]);
  useEffect(() => {
    obtenerCargos().then(({ data }) => setCargos(data || []));
  }, []);
  return (
    <select
      className="form-group input neon-btn"
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      <option value="">Selecciona un cargo</option>
      {cargos.map(cargo => (
        <option key={cargo.id} value={cargo.id}>
          {cargo.cargo}
        </option>
      ))}
    </select>
  );
}