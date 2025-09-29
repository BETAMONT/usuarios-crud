"use client";
import { Button } from "@/components/ui/button";
import { Edit, Trash2, Plus } from "lucide-react";

export default function TablaUsuarios({ usuarios, onEdit, onDelete, onNew, isLoading = false }) {
  return (
    <div className="neon-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-accent drop-shadow">Usuarios</h2>
        <Button className="neon-btn" onClick={onNew}>
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Usuario
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="neon-table w-full">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Username</th>
              <th>Email</th>
              <th>Edad</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-accent">Cargando...</td>
              </tr>
            ) : usuarios.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-8 text-accent">No hay usuarios registrados</td>
              </tr>
            ) : (
              usuarios.map((usuario) => (
                <tr key={usuario.id}>
                  <td>{usuario.id}</td>
                  <td>{usuario.nombre}</td>
                  <td>{usuario.username}</td>
                  <td>{usuario.email}</td>
                  <td>{usuario.edad}</td>
                  <td>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="neon-btn"
                        onClick={() => onEdit(usuario)}
                        title="Editar"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        className="neon-btn destructive"
                        onClick={() => onDelete(usuario)}
                        title="Eliminar"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}