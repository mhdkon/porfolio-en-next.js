import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { IconoGithub } from "@/components/icons/Marcas";
import { proyectos } from "@/lib/data";
import { notFound } from "next/navigation";

export default function PaginaDetalleProyecto({
  params,
}: {
  params: { slug: string };
}) {
  const proyecto = proyectos.find((p) => p.slug === params.slug);

  if (!proyecto) {
    notFound();
  }

  const Icono = proyecto.icono;

  return (
    <section className="seccion contenedor detalle-proyecto">
      <Link href="/" className="enlace-volver">
        <ArrowLeft size={16} /> Volver
      </Link>

      <div className="cabecera-detalle">
        <Icono size={32} />
        <h1>{proyecto.titulo}</h1>
        <span className="estado">{proyecto.estado}</span>
      </div>

      <p className="descripcion-detalle">{proyecto.descripcion}</p>

      <img
        src={proyecto.imagen}
        alt={proyecto.titulo}
        className="imagen-detalle"
      />

      <div className="metricas-proyecto metricas-detalle">
        {proyecto.metricas.map((m, i) => (
          <div key={i} className="metrica">
            <strong>{m.valor}</strong>
            <span>{m.descripcion}</span>
          </div>
        ))}
      </div>

      <h2>Características</h2>
      <div className="rejilla-caracteristicas">
        {proyecto.caracteristicas.map((c, i) => (
          <div key={i} className="tarjeta-caracteristica">
            <h4>{c.titulo}</h4>
            <p>{c.descripcion}</p>
          </div>
        ))}
      </div>

      <h2>Pila tecnológica</h2>
      <div className="pila-tecnologica">
        {proyecto.pilaTecnologica.map((t, i) => (
          <div key={i} className="grupo-tecnologico">
            <strong>{t.etiqueta}:</strong> {t.valor}
          </div>
        ))}
      </div>

      <div className="enlaces-detalle">
        <a
          href={proyecto.urlDemo}
          target="_blank"
          rel="noopener noreferrer"
          className="boton primario"
        >
          <ExternalLink size={16} /> Ver en vivo
        </a>
        <a
          href={proyecto.urlRepo}
          target="_blank"
          rel="noopener noreferrer"
          className="boton secundario"
        >
          <IconoGithub size={16} /> Repositorio
        </a>
      </div>
    </section>
  );
}