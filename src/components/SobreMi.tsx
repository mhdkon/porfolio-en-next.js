import { MapPin } from "lucide-react";
import { datosPersonales } from "@/lib/data";
import TituloSeccion from "@/components/TituloSeccion";

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="seccion">
      <TituloSeccion subtitulo="Un poco sobre mí y cómo trabajo">
        Sobre mí
      </TituloSeccion>
      <div className="rejilla-sobre-mi">
        <div>
          <h3 className="ubicacion-sobre-mi">
            <MapPin size={20} /> {datosPersonales.ubicacion}
          </h3>
          {datosPersonales.biografia.map((p, i) => (
            <p key={i} className="texto">
              {p}
            </p>
          ))}
        </div>
        <div>
          <h3 className="subtitulo-sobre-mi">Mi filosofía de trabajo</h3>
          {datosPersonales.filosofia.map((p, i) => (
            <p key={i} className="texto">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
