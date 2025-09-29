"use client";
export default function TablaTickeos({ tickeos, horaIngreso, horaSalida }) {
  if (!tickeos || tickeos.length === 0) {
    return <div className="text-center py-4">No hay tickeos registrados.</div>;
  }

  // Funciones para comparar hora
  const esTarde = (horaTickeo, horaReferencia) => horaTickeo > horaReferencia;
  const esTemprano = (horaTickeo, horaReferencia) => horaTickeo < horaReferencia;

  return (
    <table className="neon-table w-full mt-4">
      <thead>
        <tr>
          <th>Usuario</th>
          <th>Fecha</th>
          <th>Hora</th>
          <th>Tipo</th>
          <th>Puntualidad</th>
        </tr>
      </thead>
      <tbody>
        {tickeos.map(t => (
          <tr key={t.id}>
            <td>{t.usuarios?.nombre} ({t.usuarios?.username})</td>
            <td>{t.fecha}</td>
            <td>{t.hora}</td>
            <td>{t.tipo}</td>
            <td>
              {t.tipo === "entrada" ? (
                esTarde(t.hora, horaIngreso)
                  ? <span className="text-red-500 font-bold">Tarde</span>
                  : <span className="text-green-500 font-bold">Temprano</span>
              ) : t.tipo === "salida" ? (
                esTemprano(t.hora, horaSalida)
                  ? <span className="text-yellow-400 font-bold">Se fue temprano</span>
                  : esTarde(t.hora, horaSalida)
                  ? <span className="text-blue-400 font-bold">Salió tarde</span>
                  : <span className="text-green-500 font-bold">A tiempo</span>
              ) : "-"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}