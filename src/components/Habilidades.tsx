import { habilidades } from "@/lib/data";
import TituloSeccion from "@/components/TituloSeccion";

export default function Habilidades() {
  const reales = habilidades.filter((h) => h.nivel === "Proyecto real");
  const aprendizaje = habilidades.filter((h) => h.nivel === "En aprendizaje");

  return (
    <section id="habilidades" className="seccion">
      <TituloSeccion subtitulo="Tecnologías que domino con proyectos reales y las que estoy aprendiendo">
        Habilidades
      </TituloSeccion>

      <h3 className="subtitulo-habilidades">Con proyectos reales</h3>
      <div className="rejilla-habilidades">
        {reales.map((habilidad) => {
          const Icono = habilidad.icono;
          return (
            <div
              key={habilidad.nombre}
              className={`tarjeta-habilidad ${habilidad.color}`}
            >
              <Icono size={28} />
              <span>{habilidad.nombre}</span>
              <small>{habilidad.categoria}</small>
            </div>
          );
        })}
      </div>

      <h3 className="subtitulo-habilidades">En aprendizaje</h3>
      <div className="etiquetas-aprendizaje">
        {aprendizaje.map((item) => (
          <span key={item.nombre} className="etiqueta">
            {item.nombre}
          </span>
        ))}
      </div>
    </section>
  );
}
