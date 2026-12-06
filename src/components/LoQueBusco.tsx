import { Target } from "lucide-react";
import { datosPersonales } from "@/lib/data";

export default function LoQueBusco() {
  return (
    <section id="busco" className="seccion">
      <div className="lo-que-busco">
        <div className="lo-que-busco-icono">
          <Target size={28} />
        </div>
        <div>
          <h2>Lo que busco</h2>
          <p>{datosPersonales.loQueBusco}</p>
        </div>
      </div>
    </section>
  );
}
