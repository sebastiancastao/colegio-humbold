import Link from "next/link";

export default function Home() {
  return (
    <main className="home">
      <div className="home-inner">
        <div className="eyebrow">Colegio Alexander von Humboldt</div>
        <h1>Arquitectura SEO · Fase 1</h1>
        <p>
          Documentos estratégicos del rediseño web: la propuesta de arquitectura
          contada como recorrido narrativo y los user flows que la traducen en
          decisiones de navegación y conversión.
        </p>
        <div className="home-cards">
          <Link className="home-card" href="/propuesta">
            <small>Scrollytelling estratégico</small>
            <h2>Propuesta de arquitectura SEO</h2>
            <p>
              De una web fragmentada a un núcleo digital con propósito: diagnóstico,
              5 pilares, sitemap jerárquico, ruta de conversión, las 40 URLs del
              núcleo y el roadmap de implementación.
            </p>
            <span>Recorrer la propuesta →</span>
          </Link>
          <Link className="home-card" href="/flujo">
            <small>User Flow</small>
            <h2>Cómo avanza cada usuario</h2>
            <p>
              Personas, flujo maestro de interacción, recorridos prioritarios,
              fricciones a evitar y principios de UX para implementar la nueva
              arquitectura.
            </p>
            <span>Ver los user flows →</span>
          </Link>
          <Link className="home-card" href="/mapa">
            <small>Diagrama de nodos</small>
            <h2>Mapa del sitio</h2>
            <p>
              La arquitectura completa como diagrama interactivo: del punto de
              entrada a los cinco pilares estratégicos y las páginas del núcleo
              de la Fase 1.
            </p>
            <span>Explorar el mapa →</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
