import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { IconoGithub } from "@/components/icons/Marcas";
import { proyectos } from "@/lib/data";
import TituloSeccion from "@/components/TituloSeccion";

export default function Proyectos() {
  return (
    <section id="proyectos" className="seccion">
      <TituloSeccion subtitulo="Aplicaciones modernas, escalables y con código limpio">
        Proyectos destacados
      </TituloSeccion>

      <p className="aviso">
        Algunas demostraciones están en servidores gratuitos y pueden tardar
        hasta un minuto en arrancar la primera vez.
      </p>

      <div className="rejilla-proyectos">
        {proyectos.map((proyecto) => {
          const Icono = proyecto.icono;
          return (
            <article key={proyecto.slug} className="tarjeta-proyecto">
              <div className="imagen-proyecto">
                <img
                  src={proyecto.imagen}
                  alt={proyecto.titulo}
                  loading="lazy"
                />
                <div className="superposicion-proyecto">
                  <a
                    href={proyecto.urlDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="boton boton-superposicion"
                  >
                    Ver en vivo
                  </a>
                </div>
              </div>
              <div className="cuerpo-proyecto">
                <h3>
                  <Icono size={20} /> {proyecto.titulo}
                </h3>
                <p>{proyecto.descripcionCorta}</p>

                <div className="metricas-proyecto">
                  {proyecto.metricas.map((m, i) => (
                    <div key={i} className="metrica">
                      <strong>{m.valor}</strong>
                      <span>{m.descripcion}</span>
                    </div>
                  ))}
                </div>

                <div className="etiquetas-proyecto">
                  {proyecto.etiquetas.map((etiqueta) => (
                    <span key={etiqueta}>{etiqueta}</span>
                  ))}
                </div>
                <div className="enlaces-proyecto">
                  <a
                    href={proyecto.urlDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} /> En vivo
                  </a>
                  <a
                    href={proyecto.urlRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <IconoGithub size={16} /> Código
                  </a>
                  <Link
                    href={`/proyecto/${proyecto.slug}`}
                    className="enlace-detalle"
                  >
                    Ver detalle <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}