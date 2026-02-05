'use client';
import { useState } from 'react';
import { usarTareas } from '../context/ProveedorTareas';

export default function FormularioTarea() {
  const { agregarTarea } = usarTareas();

  const [titulo, setTitulo] = useState('');
  const [desc, setDesc] = useState('');

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titulo.trim() || !desc.trim()) return;

    agregarTarea(titulo, desc);
    
    setTitulo('');
    setDesc('');
  };

  return (
    <form onSubmit={manejarEnvio} className="caja-formulario">
      <h3>Nueva Tarea</h3>
      <div className="grupo-input">
        <label>Título:</label>
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ej: Comprar pozol chuco"
        />
      </div>
      <div className="grupo-input">
        <label>Descripción:</label>
        <input
          type="text"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Detalles de la tareapp..."
        />
      </div>
      <button type="submit" className="boton-agregar">Guardar Tarea</button>
    </form>
  );
}