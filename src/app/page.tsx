import Portada from "@/components/Portada";
import LoQueBusco from "@/components/LoQueBusco";
import SobreMi from "@/components/SobreMi";
import Habilidades from "@/components/Habilidades";
import Proyectos from "@/components/Proyectos";
import Experiencia from "@/components/Experiencia";
import Certificaciones from "@/components/Certificaciones";
import Contacto from "@/components/Contacto";

export default function PaginaInicio() {
  return (
    <>
      <Portada />
      <LoQueBusco />
      <SobreMi />
      <Habilidades />
      <Proyectos />
      <Experiencia />
      <Certificaciones />
      <Contacto />
    </>
  );
}
