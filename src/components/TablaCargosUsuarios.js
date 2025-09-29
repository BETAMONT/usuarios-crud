"use client";
export default function TablaCargosUsuarios({ usuarios }) {
  if (!usuarios || usuarios.length === 0) {
    return <div className="text-center py-4">No hay usuarios con este cargo.</div>;
  }
  return (
    <table className="neon-table w-full mt-4">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Username</th>
          <th>Email</th>
          <th>Fecha Inicio</th>
        </tr>
      </thead>
      <tbody>
        {usuarios.map(u => (
          <tr key={u.id}>
            <td>{u.usuarios.id}</td>
            <td>{u.usuarios.nombre}</td>
            <td>{u.usuarios.username}</td>
            <td>{u.usuarios.email}</td>
            <td>{u.fecha_inicio}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}