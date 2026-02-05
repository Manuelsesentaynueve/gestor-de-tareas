export type EstadoTarea = 'Pendiente' | 'En Proceso' | 'Completada';

export interface InterfazTarea {
  id: string;
  titulo: string;
  descripcion: string;
  estado: EstadoTarea;
}

export interface InterfazContexto {
  listadoTareas: InterfazTarea[];
  agregarTarea: (titulo: string, descripcion: string) => void;
  actualizarEstado: (id: string, nuevoEstado: EstadoTarea) => void;
}

