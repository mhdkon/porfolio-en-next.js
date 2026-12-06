"use client";

import { useState } from "react";
import { Mail, Send, Copy, Check, Download } from "lucide-react";
import { IconoGithub, IconoLinkedin } from "@/components/icons/Marcas";
import { datosPersonales } from "@/lib/data";
import TituloSeccion from "@/components/TituloSeccion";

export default function Contacto() {
  const [estado, setEstado] = useState("");
  const [copiado, setCopiado] = useState(false);

  const copiar = async (texto: string) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      /* ignorar */
    }
  };

  const manejarEnvio = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    const nombre = datos.get("nombre");
    const correo = datos.get("correo");
    const mensaje = datos.get("mensaje");

    window.location.href = `mailto:${datosPersonales.correo}?subject=Contacto de ${nombre}&body=${mensaje}%0A%0ACorreo: ${correo}`;
    setEstado("Abriendo tu cliente de correo...");
  };

  return (
    <section id="contacto" className="seccion">
      <TituloSeccion subtitulo="¿Tienes un proyecto en mente o una vacante? ¡Hablemos!">
        Contacto
      </TituloSeccion>

      <div className="contenedor-contacto">
        <form onSubmit={manejarEnvio} className="formulario-contacto">
          <input type="text" name="nombre" placeholder="Nombre" required />
          <input
            type="email"
            name="correo"
            placeholder="Correo electrónico"
            required
          />
          <textarea name="mensaje" placeholder="Mensaje" rows={5} required />
          <button type="submit" className="boton primario completo">
            Enviar mensaje <Send size={18} />
          </button>
          {estado && <p className="estado">{estado}</p>}
        </form>

        <div className="contacto-alternativo">
          <p>
            O escríbeme directamente a{" "}
            <a href={`mailto:${datosPersonales.correo}`}>
              {datosPersonales.correo}
            </a>
          </p>
          <button
            type="button"
            className="boton secundario boton-copiar"
            onClick={() => copiar(datosPersonales.correo)}
          >
            {copiado ? <Check size={16} /> : <Copy size={16} />}
            {copiado ? "¡Copiado!" : "Copiar correo"}
          </button>

          <a
            href={datosPersonales.urlCv}
            download="Mohamed_Kone_Desarrollador_FullStack.pdf"
            className="boton secundario boton-cv-contacto"
          >
            <Download size={16} /> Descargar CV en PDF
          </a>

          <div className="redes-sociales">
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
      </div>
    </section>
  );
}