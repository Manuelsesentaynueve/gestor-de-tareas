'use client';

import { usarTareas } from '../context/ProveedorTareas';
import { EstadoTarea } from '../tipos/definiciones';

export default function TablaTareas() {
  const { listadoTareas, actualizarEstado } = usarTareas();

  if (listadoTareas.length === 0) {
    return <p className="mensaje-vacio">No hay tareas pendientes. ¡Descansa Chiqui!</p>;
  }

  return (
    <div className="contenedor-tabla">
      <table className="tabla-oscura">
        <thead>
          <tr>
            <th>ID</th>
            <th>Título</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {listadoTareas.map((tarea) => (
            <tr key={tarea.id}>
              <td><small>{tarea.id.slice(0, 5)}...</small></td>
              <td>{tarea.titulo}</td>
              <td>{tarea.descripcion}</td>
              <td>
                <span className={`etiqueta ${tarea.estado.toLowerCase().replace(' ', '-')}`}>
                  {tarea.estado}
                </span>
              </td>
              <td>
                <select
                  value={tarea.estado}
                  onChange={(e) => actualizarEstado(tarea.id, e.target.value as EstadoTarea)}
                  className="selector-estado"
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="En Proceso">En Proceso</option>
                  <option value="Completada">Completada</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}