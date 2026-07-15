import MapaView from "./MapaView";
import "./mapa.css";

export const metadata = {
  title: "Mapa del sitio",
  description:
    "La arquitectura del nuevo sitio del Colegio Alexander von Humboldt como diagrama de nodos: entrada, inicio, cinco pilares y sus páginas.",
};

export default function MapaPage() {
  return <MapaView />;
}
