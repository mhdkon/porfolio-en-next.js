"use client";

import { Mail } from "lucide-react";
import { IconoGithub, IconoLinkedin } from "@/components/icons/Marcas";
import { datosPersonales } from "@/lib/data";

export default function PieDePagina() {
  return (
    <footer className="pie-de-pagina">
      <div className="contenedor interior-pie-de-pagina">
        <p>
          © {new Date().getFullYear()} {datosPersonales.nombre}
        </p>
        <div className="redes-pie-de-pagina">
          <a
            href={datosPersonales.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <IconoGithub size={20} />
          </a>
          <a
            href={datosPersonales.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <IconoLinkedin size={20} />
          </a>
          <a href={`mailto:${datosPersonales.correo}`} aria-label="Correo">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}