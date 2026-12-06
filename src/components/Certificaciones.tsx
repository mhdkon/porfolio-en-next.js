import { GraduationCap, ExternalLink } from "lucide-react";
import { certificaciones } from "@/lib/data";
import TituloSeccion from "@/components/TituloSeccion";

export default function Certificaciones() {
  return (
    <section id="certificaciones" className="seccion">
      <TituloSeccion subtitulo="Formación complementaria y certificados">
        Certificaciones
      </TituloSeccion>
      <div className="rejilla-certificaciones">
        {certificaciones.map((c, i) => (
          <div key={i} className="tarjeta-certificacion">
            <GraduationCap size={22} />
            <div>
              <h4>{c.titulo}</h4>
              <p>
                {c.entidad} · {c.anio}
              </p>
              {c.url && (
                <a href={c.url} target="_blank" rel="noopener noreferrer">
                  Ver certificado <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
