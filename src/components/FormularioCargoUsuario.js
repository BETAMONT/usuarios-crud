"use client";
import { useEffect, useState } from "react";
import { obtenerUsuarios } from "@/lib/usuarios";
import { obtenerCargos } from "@/lib/cargos";

export default function FormularioCargoUsuario({ onSubmit, isLoading }) {
  const [usuarios, setUsuarios] = useState([]);
  const [cargos, setCargos] = useState([]);
  const [form, setForm] = useState({ id_usuario: "", id_cargo: "", fecha_inicio: "" });

  useEffect(() => {
    obtenerUsuarios().then(({ data }) => setUsuarios(data || []));
    obtenerCargos().then(({ data }) => setCargos(data || []));
  }, []);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    if (form.id_usuario && form.id_cargo) onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-group">
        <label>Usuario</label>
        <select name="id_usuario" value={form.id_usuario} onChange={handleChange}>
          <option value="">Selecciona un usuario</option>
          {usuarios.map(u => (
            <option key={u.id} value={u.id}>{u.nombre} ({u.username})</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Cargo</label>
        <select name="id_cargo" value={form.id_cargo} onChange={handleChange}>
          <option value="">Selecciona un cargo</option>
          {cargos.map(c => (
            <option key={c.id} value={c.id}>{c.cargo}</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Fecha inicio</label>
        <input
          type="date"
          name="fecha_inicio"
          value={form.fecha_inicio}
          onChange={handleChange}
        />
      </div>
      <button type="submit" className="neon-btn" disabled={isLoading}>
        {isLoading ? "Asignando..." : "Asignar Cargo"}
      </button>
    </form>
  );
}