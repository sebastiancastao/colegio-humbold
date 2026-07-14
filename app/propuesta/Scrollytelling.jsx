"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    id: "story-1",
    index: "CAPÍTULO 01",
    title: "La oportunidad no está en migrar más. Está en ordenar mejor.",
    body: (
      <>
        El sitio actual posee reputación y activos valiosos, pero su autoridad se
        distribuye entre páginas históricas, rutas técnicas y contenidos de bajo
        valor. La prioridad no es conservar todo: es definir qué merece ocupar el centro.
      </>
    ),
  },
  {
    id: "story-2",
    index: "CAPÍTULO 02",
    title: "471 URLs no equivalen a 471 oportunidades.",
    body: (
      <>
        El sitemap actual funciona como un volcado técnico. Además, omite páginas
        que sí atraen tráfico. La nueva arquitectura debe separar el contenido
        estratégico del ruido histórico.
      </>
    ),
  },
  {
    id: "story-3",
    index: "CAPÍTULO 03",
    title: "Cinco pilares para que familias y buscadores entiendan el colegio.",
    body: (
      <>
        <strong>Institución, Propuesta Académica, Admisión, Vida Humboldt y Comunidad Extendida</strong>{" "}
        organizan la experiencia y convierten el sitio en una estructura legible,
        escalable y coherente.
      </>
    ),
  },
  {
    id: "story-4",
    index: "CAPÍTULO 04",
    title: "El mapa web deja de ser una lista y se convierte en una jerarquía.",
    body: (
      <>
        La página de inicio distribuye autoridad hacia los cinco hubs. Cada hub
        reúne páginas con una intención clara y rutas simples, sin parámetros ni
        duplicidad innecesaria.
      </>
    ),
  },
  {
    id: "story-5",
    index: "CAPÍTULO 05",
    title: "Admisión debe ser una experiencia guiada, no una búsqueda interna.",
    body: (
      <>
        El nuevo recorrido conduce a las familias desde la propuesta educativa hasta
        el formulario, resolviendo dudas sobre niveles, requisitos, cronogramas,
        costos y modalidades.
      </>
    ),
  },
  {
    id: "story-6",
    index: "CAPÍTULO 06",
    title: "Las 40 URLs conforman el núcleo de la Fase 1.",
    body: (
      <>
        Estas rutas concentran marca, captación, autoridad académica y experiencia
        institucional. El resto de las URLs deberá evaluarse en una segunda etapa.
      </>
    ),
  },
  {
    id: "story-7",
    index: "CAPÍTULO 07",
    title: "La secuencia de ejecución protege el SEO y evita retrabajos.",
    body: (
      <>
        Primero se valida la arquitectura. Después se planifican redirecciones,
        reglas técnicas, contenidos y la clasificación del inventario restante.
      </>
    ),
  },
];

const URL_ROWS = [
  ["Marca", "/"],
  ["Institución", "/institucion/bienvenida/"],
  ["Institución", "/institucion/nosotros/"],
  ["Institución", "/institucion/historia/"],
  ["Institución", "/institucion/proyecto-educativo/"],
  ["Institución", "/institucion/campus/"],
  ["Académica", "/propuesta-academica/"],
  ["Académica", "/propuesta-academica/kindergarten/"],
  ["Académica", "/propuesta-academica/bachillerato/"],
  ["Académica", "/propuesta-academica/instituto-bbz/"],
  ["Admisión", "/admision/"],
  ["Admisión", "/admision/kindergarten/proceso/"],
  ["Admisión", "/admision/kindergarten/costos/"],
  ["Admisión", "/admision/ingreso-lateral/"],
  ["Admisión", "/admision/contacto/"],
  ["Vida Humboldt", "/vida-humboldt/calendario-escolar/"],
  ["Vida Humboldt", "/vida-humboldt/extracurriculares/"],
  ["Vida Humboldt", "/vida-humboldt/intercambios/"],
  ["Comunidad", "/comunidad/alumni/"],
  ["Comunidad", "/comunidad/publicaciones/"],
];

const NAV_TARGETS = ["hero", ...STEPS.map((s) => s.id), "final"];

export default function Scrollytelling() {
  const [chapter, setChapter] = useState(1);
  const [navActive, setNavActive] = useState("hero");
  const rootRef = useRef(null);
  const progressRef = useRef(null);
  const stepRefs = useRef([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const stepEls = stepRefs.current.filter(Boolean);
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const i = stepEls.indexOf(entry.target);
            if (i >= 0) {
              setChapter(i + 1);
              setNavActive(entry.target.id);
            }
          }
        });
      },
      { threshold: 0.55 }
    );
    stepEls.forEach((el) => stepObserver.observe(el));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setNavActive(entry.target.id);
        });
      },
      { threshold: 0.55 }
    );
    root.querySelectorAll("#hero,#final").forEach((el) => sectionObserver.observe(el));

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const value = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      if (progressRef.current) progressRef.current.style.width = value + "%";
      const shift = Math.max(-10, Math.min(10, (value % 14) - 7));
      root.querySelectorAll(".scene").forEach((scene) => {
        scene.style.transform = scene.classList.contains("active")
          ? `translateY(${shift * 0.35}px)`
          : "";
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      stepObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const sceneClass = (n) => `scene${chapter === n ? " active" : ""}`;

  return (
    <div className="st" ref={rootRef}>
      <div className="progress" ref={progressRef} />
      <div className="chapter-counter">
        <span>Capítulo</span>
        <strong>{chapter}</strong>
        <span>de {STEPS.length}</span>
      </div>

      <header className="site-header">
        <div className="brand">
          <div>
            <strong>Colegio Alexander von Humboldt</strong>
            <span>Arquitectura SEO · Fase 1</span>
          </div>
        </div>
        <div className="header-meta">
          <Link href="/">← Inicio</Link> · 20 de marzo de 2026 · Scrollytelling estratégico
        </div>
      </header>

      <nav className="chapter-nav" aria-label="Capítulos">
        {NAV_TARGETS.map((target) => (
          <a
            key={target}
            href={`#${target}`}
            className={navActive === target ? "active" : ""}
            aria-label={target}
          />
        ))}
      </nav>

      <section className="hero" id="hero">
        <div>
          <div className="eyebrow">Propuesta de arquitectura SEO · Fase 1</div>
          <h1>De una web fragmentada a un núcleo digital con propósito.</h1>
          <p>
            Esta propuesta reorganiza el sitio del Colegio Alexander von Humboldt
            alrededor de 5 pilares y 40 URLs estratégicas, priorizando claridad
            institucional, autoridad orgánica y captación de nuevas familias.
          </p>
          <div className="meta-row">
            <span className="chip">Cliente: Colegio Alexander von Humboldt</span>
            <span className="chip">Dominio: colegio-humboldt.edu.pe</span>
            <span className="chip">471 URLs actuales</span>
            <span className="chip">40 URLs prioritarias</span>
          </div>
          <div className="scroll-cue">
            <span className="mouse" />
            <span>Desplázate para recorrer la propuesta</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="browser">
            <div className="browser-bar">
              <i className="dot" /><i className="dot" /><i className="dot" />
              <div className="urlbar" />
            </div>
            <div className="browser-body">
              <div className="line sm" /><div className="line lg" /><div className="line md" />
              <div className="cards">
                <div className="card-wire" /><div className="card-wire" /><div className="card-wire" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="story">
        <div className="story-grid">
          <div className="story-copy">
            {STEPS.map((step, i) => (
              <article
                key={step.id}
                className="step"
                id={step.id}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
              >
                <div className={`step-card${chapter === i + 1 ? " active" : ""}`}>
                  <span className="step-index">{step.index}</span>
                  <h2>{step.title}</h2>
                  <p>{step.body}</p>
                </div>
              </article>
            ))}
          </div>

          <aside className="visual-stage">
            <div className="visual-frame">
              <div
                style={{
                  position: "absolute",
                  right: 22,
                  bottom: 18,
                  zIndex: 20,
                  fontSize: 11,
                  color: "var(--muted)",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "var(--blue)",
                    animation: "st-pulse 1.5s infinite",
                  }}
                />
                Continúa desplazándote
              </div>

              <div className={sceneClass(1)} id="scene-1">
                <div className="scene-title"><h3>Diagnóstico ejecutivo</h3><span className="tag">3 problemas</span></div>
                <div className="issue-grid">
                  <div className="issue"><span>01</span><h4>Arquitectura desordenada</h4><p>Páginas estratégicas y técnicas conviven sin una jerarquía clara.</p></div>
                  <div className="issue"><span>02</span><h4>Sitemap no estratégico</h4><p>La cobertura técnica no representa las páginas que realmente generan tráfico.</p></div>
                  <div className="issue"><span>03</span><h4>URLs complejas</h4><p>Parámetros y rutas históricas fragmentan el rastreo y la autoridad.</p></div>
                </div>
              </div>

              <div className={sceneClass(2)} id="scene-2">
                <div className="scene-title"><h3>El problema de escala</h3><span className="tag">Priorizar</span></div>
                <div className="big-number">471</div>
                <p style={{ color: "var(--muted)", maxWidth: 520 }}>
                  URLs actuales que no deben migrarse automáticamente sin una evaluación estratégica.
                </p>
                <div className="metric-row">
                  <div className="metric"><strong>112</strong><span>Páginas que atraen tráfico</span></div>
                  <div className="metric"><strong>79</strong><span>No aparecen en el sitemap actual</span></div>
                  <div className="metric"><strong>40</strong><span>Rutas prioritarias para la Fase 1</span></div>
                </div>
                <div className="decision-box">
                  <strong>Decisión recomendada</strong>
                  <p>Reconstruir el sitio alrededor de un núcleo estratégico, en lugar de replicar la estructura histórica.</p>
                </div>
              </div>

              <div className={sceneClass(3)} id="scene-3">
                <div className="scene-title"><h3>5 pilares estratégicos</h3><span className="tag">Nueva lógica</span></div>
                <div className="hub-wheel">
                  <div className="hub-center">Nuevo núcleo web</div>
                  <div className="hub-node n1"><small>01</small><h4>Institución</h4><p>Confianza, historia y reputación.</p></div>
                  <div className="hub-node n2"><small>02</small><h4>Propuesta Académica</h4><p>Niveles, calidad y diferenciación.</p></div>
                  <div className="hub-node n3"><small>03</small><h4>Admisión</h4><p>Captación y orientación.</p></div>
                  <div className="hub-node n4"><small>04</small><h4>Vida Humboldt</h4><p>Experiencia, servicios y comunidad.</p></div>
                  <div className="hub-node n5"><small>05</small><h4>Comunidad Extendida</h4><p>Alumni y publicaciones.</p></div>
                </div>
              </div>

              <div className={sceneClass(4)} id="scene-4">
                <div className="scene-title"><h3>Sitemap visual</h3><span className="tag">Jerarquía</span></div>
                <div className="tree">
                  <div className="root">/ · Inicio</div>
                  <div className="tree-line" />
                  <div className="tree-cols">
                    <div className="tree-col">
                      <h4>Institución</h4>
                      <div className="node">Bienvenida</div><div className="node">Nosotros</div><div className="node">Historia</div><div className="node">Campus</div><div className="node">Certificaciones</div>
                    </div>
                    <div className="tree-col">
                      <h4>Académica</h4>
                      <div className="node">Kindergarten</div><div className="node">Primaria</div><div className="node">Secundaria</div><div className="node">Bachillerato</div><div className="node">Instituto BBZ</div>
                    </div>
                    <div className="tree-col">
                      <h4>Admisión</h4>
                      <div className="node">Kindergarten</div><div className="node">Ingreso lateral</div><div className="node">Cronograma</div><div className="node">Costos</div><div className="node">Contacto</div>
                    </div>
                    <div className="tree-col">
                      <h4>Vida Humboldt</h4>
                      <div className="node">Calendario</div><div className="node">Extracurriculares</div><div className="node">Bienestar</div><div className="node">Intercambios</div><div className="node">Proyectos</div>
                    </div>
                    <div className="tree-col">
                      <h4>Comunidad</h4>
                      <div className="node">Alumni</div><div className="node">Historias</div><div className="node">Publicaciones</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={sceneClass(5)} id="scene-5">
                <div className="scene-title"><h3>Ruta de conversión</h3><span className="tag">Admisión</span></div>
                <div className="flow">
                  <div className="flow-item"><small>01</small><h4>Descubrir</h4><p>Inicio y propuesta académica.</p></div>
                  <div className="flow-item"><small>02</small><h4>Orientarse</h4><p>Hub de admisión por tipo de ingreso.</p></div>
                  <div className="flow-item"><small>03</small><h4>Resolver dudas</h4><p>Proceso, requisitos, costos y fechas.</p></div>
                  <div className="flow-item"><small>04</small><h4>Convertir</h4><p>Formulario específico y CTA visible.</p></div>
                  <div className="flow-item"><small>05</small><h4>Medir</h4><p>Eventos y objetivos de conversión.</p></div>
                </div>
              </div>

              <div className={sceneClass(6)} id="scene-6">
                <div className="scene-title"><h3>Núcleo de 40 URLs</h3><span className="tag">Fase 1</span></div>
                <div className="url-list">
                  {URL_ROWS.map(([label, url]) => (
                    <div className="url-row" key={url}>
                      <small>{label}</small>
                      <code>{url}</code>
                    </div>
                  ))}
                </div>
              </div>

              <div className={sceneClass(7)} id="scene-7">
                <div className="scene-title"><h3>Roadmap de implementación</h3><span className="tag">Orden de ejecución</span></div>
                <div className="roadmap">
                  <div className="road"><b>01</b><strong>Validar arquitectura</strong><span>Alinear SEO, branding, gerencia y tecnología.</span></div>
                  <div className="road"><b>02</b><strong>Planificar redirecciones 301</strong><span>Proteger el tráfico y la autoridad existentes.</span></div>
                  <div className="road"><b>03</b><strong>Definir SEO técnico</strong><span>Hreflang, sitemap, robots, canonicals e indexación.</span></div>
                  <div className="road"><b>04</b><strong>Crear briefs de contenido</strong><span>Definir intención, módulos, mensajes y enlazado.</span></div>
                  <div className="road"><b>05</b><strong>Preparar la Fase 2</strong><span>Migrar, fusionar, redirigir o eliminar el resto.</span></div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="final" id="final">
        <div className="final-inner">
          <div className="eyebrow" style={{ color: "#8fbbe8" }}>Resultado esperado</div>
          <h2>Un sitio más claro, más autoritativo y mejor preparado para captar nuevas familias.</h2>
          <p>
            La Fase 1 no busca conservar la complejidad heredada. Busca crear una base
            sólida para que cada sección tenga una función, cada URL una intención y
            cada recorrido un objetivo.
          </p>
          <div className="final-stats">
            <div className="final-stat"><strong>5</strong><span>Pilares estratégicos</span></div>
            <div className="final-stat"><strong>40</strong><span>URLs del núcleo</span></div>
            <div className="final-stat"><strong>1</strong><span>Arquitectura común para todos los equipos</span></div>
          </div>
        </div>
      </section>
    </div>
  );
}
