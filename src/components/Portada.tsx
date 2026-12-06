"use client";

import { useState } from "react";
import { Mail, ArrowRight, Download } from "lucide-react";
import { datosPersonales } from "@/lib/data";

function ImagenSegura({
  fuente,
  alternativa,
  textoAlternativo,
}: {
  fuente: string;
  alternativa: string;
  textoAlternativo: string;
}) {
  const [actual, setActual] = useState(fuente);
  return (
    <img
      src={actual}
      alt={textoAlternativo}
      onError={() => setActual(alternativa)}
    />
  );
}

export default function Portada() {
  return (
    <section id="inicio" className="portada">
      <div className="portada-texto">
        <span className="insignia">
          <span className="punto" /> {datosPersonales.disponibilidad}
        </span>
        <h1>
          Hola, soy <span className="resaltado">{datosPersonales.nombre}</span>
        </h1>
        <p className="puesto">{datosPersonales.puesto}</p>
        <p className="eslogan">{datosPersonales.eslogan}</p>

        <div className="portada-botones">
          <a href="#proyectos" className="boton primario">
            Ver proyectos <ArrowRight size={18} />
          </a>
          <a
            href={`mailto:${datosPersonales.correo}?subject=Oferta%20de%20trabajo`}
            className="boton secundario"
          >
            <Mail size={18} /> Hablemos
          </a>
          <a
            href={datosPersonales.urlCv}
            download="Mohamed_Kone_Desarrollador_FullStack.pdf"
            className="boton secundario"
          >
            <Download size={18} /> CV
          </a>
        </div>
      </div>

      <div className="portada-foto">
        <ImagenSegura
          fuente={datosPersonales.foto}
          alternativa={datosPersonales.fotoAlternativa}
          textoAlternativo={datosPersonales.nombre}
        />
      </div>
    </section>
  );
}
