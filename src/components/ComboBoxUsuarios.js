"use client";
import { useEffect, useState } from "react";
import { obtenerUsuarios } from "@/lib/usuarios";

export default function ComboBoxUsuarios({ value, onChange }) {
  const [usuarios, setUsuarios] = useState([]);
  useEffect(() => {
    obtenerUsuarios().then(({ data }) => setUsuarios(data || []));
  }, []);
  return (
    <select
      className="form-group input neon-btn"
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      <option value="">Todos los usuarios</option>
      {usuarios.map(u => (
        <option key={u.id} value={u.id}>
          {u.nombre} ({u.username})
        </option>
      ))}
    </select>
  );
}