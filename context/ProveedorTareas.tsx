'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { InterfazTarea, InterfazContexto, EstadoTarea } from '../tipos/definiciones';

const ContextoTareas = createContext<InterfazContexto | undefined>(undefined);

export const ProveedorDeTareas = ({ children }: { children: ReactNode }) => {
    const [listadoTareas, setListadoTareas] = useState<InterfazTarea[]>([
    {
      id: '1',
      titulo: 'ir a comprar tortillas',
      descripcion: 'mi madre dijo que compre tortillas unos 15 pesos',
      estado: 'Completada',
    },
  ]);

  const agregarTarea = (titulo: string, descripcion: string) => {
    const nuevaTarea: InterfazTarea = {
      id: crypto.randomUUID(),
      titulo,
      descripcion,
      estado: 'Pendiente',
    };

    setListadoTareas((previas) => [...previas, nuevaTarea]);
  };

  const actualizarEstado = (id: string, nuevoEstado: EstadoTarea) => {
    setListadoTareas((previas) =>
      previas.map((tarea) =>
        tarea.id === id ? { ...tarea, estado: nuevoEstado } : tarea
      )
    );
  };

  return (
    <ContextoTareas.Provider value={{ listadoTareas, agregarTarea, actualizarEstado }}>
      {children}
    </ContextoTareas.Provider>
  );
};

export const usarTareas = () => {
  const contexto = useContext(ContextoTareas);
  if (!contexto) {
    throw new Error('usarTareas debe ser usado dentro de un ProveedorDeTareas');
  }
  return contexto;
};