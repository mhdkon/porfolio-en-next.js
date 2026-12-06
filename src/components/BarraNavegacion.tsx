"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { datosPersonales, enlacesNavegacion } from "@/lib/data";

export default function BarraNavegacion() {
  const [abierto, setAbierto] = useState(false);
  const [desplazado, setDesplazado] = useState(false);

  useEffect(() => {
    const alDesplazar = () => setDesplazado(window.scrollY > 20);
    window.addEventListener("scroll", alDesplazar);
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  return (
    <header className={`barra-navegacion ${desplazado ? "desplazada" : ""}`}>
      <div className="contenedor interior-barra-navegacion">
        <Link href="/" className="logotipo">
          Mohamed<span>.</span>
        </Link>

        <ul className="enlaces-navegacion">
          {enlacesNavegacion.map((e) => (
            <li key={e.href}>
              <a href={e.href}>{e.etiqueta}</a>
            </li>
          ))}
        </ul>

        <a
          href={datosPersonales.urlCv}
          download="Mohamed_Kone_Desarrollador_FullStack.pdf"
          className="boton primario boton-cv"
        >
          <Download size={16} /> CV
        </a>

        <button
          className="boton-menu"
          onClick={() => setAbierto(!abierto)}
          aria-label="Abrir menú"
          aria-expanded={abierto}
        >
          {abierto ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {abierto && (
        <ul className="menu-movil">
          {enlacesNavegacion.map((e) => (
            <li key={e.href}>
              <a href={e.href} onClick={() => setAbierto(false)}>
                {e.etiqueta}
              </a>
            </li>
          ))}
          <li>
            <a
              href={datosPersonales.urlCv}
              download="Mohamed_Kone_Desarrollador_FullStack.pdf"
            >
              <Download size={16} /> Descargar CV
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
