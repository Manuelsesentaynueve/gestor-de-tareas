import { ProveedorDeTareas } from '../context/ProveedorTareas';
import FormularioTarea from '../componentes/FormularioTarea';
import TablaTareas from '../componentes/TablaTareas';

export default function Home() {
  return (
    <main className="contenedor-principal">
      <ProveedorDeTareas>
        <header>
          <h1>Gestor de Tareas</h1>
          <p>Organiza tu día pueeeee</p>
        </header>
        
        <div className="tablero">
          <section className="seccion-formulario">
            <FormularioTarea />
          </section>
          
          <section className="seccion-lista">
            <TablaTareas />
          </section>
        </div>
      </ProveedorDeTareas>
    </main>
  );
}