import { Briefcase, GraduationCap } from "lucide-react";
import { experiencia } from "@/lib/data";
import TituloSeccion from "@/components/TituloSeccion";

export default function Experiencia() {
  return (
    <section id="experiencia" className="seccion">
      <TituloSeccion subtitulo="Mi trayectoria profesional y formación">
        Experiencia
      </TituloSeccion>
      <div className="linea-tiempo">
        {experiencia.map((item, i) => {
          const Icono = item.tipo === "trabajo" ? Briefcase : GraduationCap;
          return (
            <div key={i} className="elemento-linea-tiempo">
              <span className="icono-linea-tiempo">
                <Icono size={16} />
              </span>
              <div className="contenido-linea-tiempo">
                <span className="periodo">{item.periodo}</span>
                <h3>{item.puesto}</h3>
                <p className="empresa">{item.empresa}</p>
                <ul>
                  {item.descripcion.map((d, j) => (
                    <li key={j}>{d}</li>
                  ))}
                </ul>
                {item.metricas && (
                  <div className="metricas-experiencia">
                    {item.metricas.map((m, j) => (
                      <div key={j} className="metrica">
                        <strong>{m.valor}</strong>
                        <span>{m.descripcion}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
