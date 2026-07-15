"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "hero", label: "Introducción" },
  { id: "personas", label: "Usuarios" },
  { id: "flow", label: "Flujo maestro" },
  { id: "journeys", label: "Recorridos" },
  { id: "fricciones", label: "Fricciones" },
  { id: "prioridades", label: "Prioridades" },
];

export default function FlujoView() {
  const [active, setActive] = useState("hero");
  const rootRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealEls = root.querySelectorAll("[data-reveal]");
    let revealObserver;
    if (reduced) {
      revealEls.forEach((el) => el.classList.add("in"));
    } else {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }

    if (!reduced) {
      root.querySelectorAll(".flow-svg > path").forEach((path, i) => {
        const len = path.getTotalLength();
        path.style.strokeDasharray = len;
        path.style.strokeDashoffset = len;
        path.style.transition = `stroke-dashoffset 1.1s cubic-bezier(.22,1,.36,1) ${0.5 + i * 0.25}s`;
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            path.style.strokeDashoffset = 0;
          })
        );
      });
    }

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    SECTIONS.forEach((s) => {
      const el = root.querySelector(`#${s.id}`);
      if (el) spy.observe(el);
    });

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      if (progressRef.current) {
        progressRef.current.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0) + "%";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      revealObserver?.disconnect();
      spy.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const current = SECTIONS.findIndex((s) => s.id === active) + 1;

  return (
    <div className="uf" ref={rootRef}>
      <div className="progress" ref={progressRef} />
      <div className="section-counter">
        <span>Sección</span>
        <strong>{current || 1}</strong>
        <span>de {SECTIONS.length}</span>
      </div>

      <header>
        <div className="brand">
          <strong>Colegio Alexander von Humboldt</strong>
          <span>User Flow SEO · Fase 1</span>
        </div>
        <nav>
          <Link href="/">← Inicio</Link>
          <a href="#personas" className={active === "personas" ? "active" : ""}>Usuarios</a>
          <a href="#flow" className={active === "flow" ? "active" : ""}>Flujo maestro</a>
          <a href="#journeys" className={active === "journeys" ? "active" : ""}>Recorridos</a>
          <a href="#fricciones" className={active === "fricciones" ? "active" : ""}>Fricciones</a>
          <a href="#prioridades" className={active === "prioridades" ? "active" : ""}>Prioridades</a>
        </nav>
      </header>

      <nav className="section-dots" aria-label="Secciones">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={active === s.id ? "active" : ""}
            aria-label={s.label}
          />
        ))}
      </nav>

      <main>
        <section className="section" id="hero">
          <div className="inner hero">
            <div data-reveal>
              <div className="eyebrow">Propuesta complementaria · User Flow</div>
              <h1>Cómo cada usuario debe avanzar por el nuevo sitio.</h1>
              <p className="lead">
                Este documento traduce la arquitectura SEO en recorridos reales: qué
                busca cada usuario, qué decisiones toma, qué páginas necesita y dónde
                debe producirse la conversión.
              </p>
              <div className="meta">
                <span className="chip">Familias nuevas</span>
                <span className="chip">Familias actuales</span>
                <span className="chip">Estudiantes</span>
                <span className="chip">Alumni y comunidad</span>
              </div>
              <div className="scroll-cue">
                <span className="mouse" />
                <span>Desplázate para recorrer los flujos</span>
              </div>
            </div>
            <div className="hero-flow" data-reveal style={{ "--d": "0.15s" }}>
              <svg className="flow-svg" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <marker id="arrowHead" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto" markerUnits="strokeWidth">
                    <path d="M0,0 L10,5 L0,10 z" fill="#9aa6b5" />
                  </marker>
                </defs>
                <path d="M 215 273 L 275 273" markerEnd="url(#arrowHead)" />
                <path d="M 485 273 L 620 273 L 620 125 L 760 125" markerEnd="url(#arrowHead)" />
                <path d="M 485 273 L 760 273" markerEnd="url(#arrowHead)" />
                <path d="M 485 273 L 620 273 L 620 423 L 760 423" markerEnd="url(#arrowHead)" />
              </svg>
              <div className="flow-node entry" data-reveal style={{ "--d": "0.35s" }}>
                <small>ENTRADA</small>
                <h4>Google / Directo / Campaña</h4>
                <p>El usuario llega con una intención concreta.</p>
              </div>
              <div className="flow-node hub" data-reveal style={{ "--d": "0.55s" }}>
                <small>ORIENTACIÓN</small>
                <h4>Hub principal</h4>
                <p>La arquitectura identifica la necesidad.</p>
              </div>
              <div className="flow-node level" data-reveal style={{ "--d": "0.75s" }}>
                <small>EXPLORAR</small>
                <h4>Conocer un nivel</h4>
                <p>Oferta académica y diferencial.</p>
              </div>
              <div className="flow-node process" data-reveal style={{ "--d": "0.95s" }}>
                <small>DECIDIR</small>
                <h4>Proceso de admisión</h4>
                <p>Requisitos, fechas y costos.</p>
              </div>
              <div className="flow-node contact" data-reveal style={{ "--d": "1.15s" }}>
                <small>CONVERTIR</small>
                <h4>Contactar admisiones</h4>
                <p>Formulario, llamada o visita.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="personas">
          <div className="inner">
            <div className="section-head" data-reveal>
              <div>
                <div className="eyebrow">01 · Usuarios principales</div>
                <h2>Cuatro necesidades, cuatro recorridos</h2>
              </div>
              <p>
                La arquitectura debe responder de forma distinta según la intención.
                No todos los usuarios deben atravesar el mismo menú ni llegar al mismo CTA.
              </p>
            </div>
            <div className="personas">
              <article className="persona" data-reveal>
                <div className="avatar" />
                <small>PERSONA 01</small>
                <h3>Familia nueva</h3>
                <p>Evalúa el colegio y necesita reducir incertidumbre antes de contactar.</p>
                <ul>
                  <li>Modelo educativo</li>
                  <li>Niveles</li>
                  <li>Proceso educativo</li>
                  <li>Visita o formulario</li>
                </ul>
              </article>
              <article className="persona" data-reveal style={{ "--d": "0.12s" }}>
                <div className="avatar" />
                <small>PERSONA 02</small>
                <h3>Familia actual</h3>
                <p>Busca información práctica y recurrente con el menor número de clics.</p>
                <ul>
                  <li>Calendario</li>
                  <li>Servicios</li>
                  <li>Biblioteca</li>
                  <li>Contacto</li>
                </ul>
              </article>
              <article className="persona" data-reveal style={{ "--d": "0.24s" }}>
                <div className="avatar" />
                <small>PERSONA 03</small>
                <h3>Estudiante</h3>
                <p>Explora oportunidades académicas, extracurriculares e internacionales.</p>
                <ul>
                  <li>Deportes</li>
                  <li>Intercambios</li>
                  <li>Bachillerato</li>
                  <li>Instituto BBZ</li>
                </ul>
              </article>
              <article className="persona" data-reveal style={{ "--d": "0.36s" }}>
                <div className="avatar" />
                <small>PERSONA 04</small>
                <h3>Alumni / comunidad</h3>
                <p>Busca mantener el vínculo con la institución y su historia.</p>
                <ul>
                  <li>Alumni</li>
                  <li>Historias</li>
                  <li>Publicaciones</li>
                  <li>Eventos y contacto</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="flow">
          <div className="inner">
            <div className="section-head" data-reveal>
              <div>
                <div className="eyebrow">02 · Flujo maestro</div>
                <h2>Mapa de interacción del nuevo sitio</h2>
              </div>
              <p>El flujo muestra cómo cada usuario entra, se orienta, toma decisiones y llega a una acción útil.</p>
            </div>
            <div className="flow-board" data-reveal style={{ "--d": "0.15s" }}>
              <div className="canvas">
                <div className="lane-label l1">Familia nueva</div>
                <div className="lane-label l2">Familia actual</div>
                <div className="lane-label l3">Estudiante</div>
                <div className="lane-label l4">Alumni / comunidad</div>
                <div className="lane-line ll1" />
                <div className="lane-line ll2" />
                <div className="lane-line ll3" />

                {/* Lane 1 */}
                <div className="node entry" style={{ left: 230, top: 45 }}>
                  <small>ENTRADA</small>
                  <strong>Google / Campaña</strong>
                  <span>“colegio alemán Lima”, “admisión kindergarten”</span>
                </div>
                <div className="node" style={{ left: 455, top: 45 }}>
                  <small>LANDING</small>
                  <strong>Inicio o página de nivel</strong>
                  <span>Diferencial, reputación y propuesta académica.</span>
                </div>
                <div className="node decision" style={{ left: 690, top: 35 }}>
                  <div className="inside"><strong>¿Busca admisión?</strong></div>
                </div>
                <div className="node" style={{ left: 900, top: 45 }}>
                  <small>ORIENTACIÓN</small>
                  <strong>/admision/</strong>
                  <span>Selecciona tipo de ingreso.</span>
                </div>
                <div className="node cta" style={{ left: 1100, top: 45 }}>
                  <small>CONVERSIÓN</small>
                  <strong>/admision/contacto/</strong>
                  <span>Formulario, llamada o visita.</span>
                </div>
                <i className="connector" style={{ left: 410, top: 92, width: 45 }} />
                <i className="connector" style={{ left: 635, top: 92, width: 55 }} />
                <i className="connector" style={{ left: 825, top: 92, width: 75 }} />
                <i className="connector" style={{ left: 1080, top: 92, width: 20 }} />

                {/* Lane 2 */}
                <div className="node entry" style={{ left: 230, top: 210 }}>
                  <small>ENTRADA</small>
                  <strong>Acceso directo</strong>
                  <span>Busca una tarea práctica.</span>
                </div>
                <div className="node decision" style={{ left: 475, top: 200 }}>
                  <div className="inside"><strong>¿Qué necesita?</strong></div>
                </div>
                <div className="node" style={{ left: 690, top: 190 }}>
                  <small>UTILIDAD</small>
                  <strong>Calendario / servicios</strong>
                  <span>Información recurrente y visible.</span>
                </div>
                <div className="node cta" style={{ left: 930, top: 210 }}>
                  <small>RESULTADO</small>
                  <strong>Resolver sin fricción</strong>
                  <span>Máximo 2 clics desde inicio.</span>
                </div>
                <i className="connector" style={{ left: 410, top: 257, width: 65 }} />
                <i className="connector" style={{ left: 610, top: 257, width: 80 }} />
                <i className="connector" style={{ left: 870, top: 257, width: 60 }} />

                {/* Lane 3 */}
                <div className="node entry" style={{ left: 230, top: 375 }}>
                  <small>ENTRADA</small>
                  <strong>Menú / Buscador</strong>
                  <span>Explora oportunidades.</span>
                </div>
                <div className="node" style={{ left: 455, top: 375 }}>
                  <small>EXPLORAR</small>
                  <strong>Vida Humboldt</strong>
                  <span>Extracurriculares, deportes e intercambios.</span>
                </div>
                <div className="node decision" style={{ left: 700, top: 365 }}>
                  <div className="inside"><strong>¿Académico o extracurricular?</strong></div>
                </div>
                <div className="node" style={{ left: 930, top: 355 }}>
                  <small>PROFUNDIZAR</small>
                  <strong>Bachillerato / BBZ</strong>
                  <span>Ruta académica o profesional.</span>
                </div>
                <div className="node cta" style={{ left: 1120, top: 375 }}>
                  <small>ACCIÓN</small>
                  <strong>Solicitar información</strong>
                  <span>Contacto o contenido relacionado.</span>
                </div>
                <i className="connector" style={{ left: 410, top: 422, width: 45 }} />
                <i className="connector" style={{ left: 635, top: 422, width: 65 }} />
                <i className="connector" style={{ left: 835, top: 422, width: 95 }} />
                <i className="connector" style={{ left: 1100, top: 422, width: 20 }} />

                {/* Lane 4 */}
                <div className="node entry" style={{ left: 230, top: 540 }}>
                  <small>ENTRADA</small>
                  <strong>Directo / Social</strong>
                  <span>Busca vínculo institucional.</span>
                </div>
                <div className="node" style={{ left: 455, top: 540 }}>
                  <small>HUB</small>
                  <strong>/comunidad/alumni/</strong>
                  <span>Acceso a historias y publicaciones.</span>
                </div>
                <div className="node" style={{ left: 700, top: 540 }}>
                  <small>CONTENIDO</small>
                  <strong>Historias / Klick</strong>
                  <span>Reputación y memoria institucional.</span>
                </div>
                <div className="node cta" style={{ left: 940, top: 540 }}>
                  <small>VÍNCULO</small>
                  <strong>Participar o contactar</strong>
                  <span>Actualizar datos, compartir historia o asistir.</span>
                </div>
                <i className="connector" style={{ left: 410, top: 587, width: 45 }} />
                <i className="connector" style={{ left: 635, top: 587, width: 65 }} />
                <i className="connector" style={{ left: 880, top: 587, width: 60 }} />

                <span className="note" style={{ left: 675, top: 145 }}>
                  La admisión debe ser visible desde cualquier página estratégica.
                </span>
                <span className="note" style={{ left: 680, top: 310 }}>
                  Las tareas recurrentes no deben esconderse dentro de estructuras institucionales.
                </span>
              </div>
            </div>
            <div className="legend" data-reveal style={{ "--d": "0.3s" }}>
              <span><i style={{ background: "var(--blue-soft)", borderColor: "var(--blue)" }} />Entrada</span>
              <span><i style={{ background: "#fff" }} />Página o acción</span>
              <span><i style={{ background: "var(--amber-soft)", borderColor: "#d6ad77" }} />Decisión</span>
              <span><i style={{ background: "var(--green-soft)", borderColor: "#82b9aa" }} />Conversión</span>
            </div>
          </div>
        </section>

        <section className="section" id="journeys">
          <div className="inner">
            <div className="section-head" data-reveal>
              <div>
                <div className="eyebrow">03 · Recorridos prioritarios</div>
                <h2>Tres user journeys críticos</h2>
              </div>
              <p>Estos son los recorridos que más impacto tienen sobre captación, experiencia y reputación.</p>
            </div>
            <div className="journey-grid">
              <article className="journey" data-reveal>
                <div className="journey-head">
                  <h3>Admisión Kindergarten</h3>
                  <span className="journey-tag">Conversión</span>
                </div>
                <div className="steps">
                  <div className="step"><span className="step-num">1</span><div><strong>Entrada</strong><p>Google, campaña o recomendación.</p></div></div>
                  <div className="step"><span className="step-num">2</span><div><strong>Evaluación</strong><p>Kindergarten, proyecto educativo y campus.</p></div></div>
                  <div className="step"><span className="step-num">3</span><div><strong>Decisión</strong><p>Proceso, cronograma y costos.</p></div></div>
                  <div className="step"><span className="step-num">4</span><div><strong>Conversión</strong><p>Formulario o solicitud de visita.</p></div></div>
                </div>
              </article>
              <article className="journey" data-reveal style={{ "--d": "0.15s" }}>
                <div className="journey-head">
                  <h3>Familia actual</h3>
                  <span className="journey-tag">Utilidad</span>
                </div>
                <div className="steps">
                  <div className="step"><span className="step-num">1</span><div><strong>Entrada directa</strong><p>Inicio o enlace guardado.</p></div></div>
                  <div className="step"><span className="step-num">2</span><div><strong>Acceso rápido</strong><p>Calendario, biblioteca o bienestar.</p></div></div>
                  <div className="step"><span className="step-num">3</span><div><strong>Resolución</strong><p>Información visible en 1–2 clics.</p></div></div>
                  <div className="step"><span className="step-num">4</span><div><strong>Contacto</strong><p>Solo cuando la página no resuelve la necesidad.</p></div></div>
                </div>
              </article>
              <article className="journey" data-reveal style={{ "--d": "0.3s" }}>
                <div className="journey-head">
                  <h3>Instituto BBZ</h3>
                  <span className="journey-tag">Aspiracional</span>
                </div>
                <div className="steps">
                  <div className="step"><span className="step-num">1</span><div><strong>Descubrimiento</strong><p>Búsqueda de formación dual o Alemania.</p></div></div>
                  <div className="step"><span className="step-num">2</span><div><strong>Exploración</strong><p>Instituto BBZ y sistema dual.</p></div></div>
                  <div className="step"><span className="step-num">3</span><div><strong>Validación</strong><p>Beneficios, requisitos y oportunidades.</p></div></div>
                  <div className="step"><span className="step-num">4</span><div><strong>Acción</strong><p>Proceso de admisión especializado.</p></div></div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="fricciones">
          <div className="inner">
            <div className="section-head" data-reveal>
              <div>
                <div className="eyebrow">04 · Fricciones y soluciones</div>
                <h2>Qué debe evitar el rediseño</h2>
              </div>
              <p>Los user flows permiten detectar problemas antes de diseñar pantallas o producir contenido.</p>
            </div>
            <div className="matrix" data-reveal style={{ "--d": "0.15s" }}>
              <table>
                <thead>
                  <tr>
                    <th>Fricción actual</th>
                    <th>Impacto</th>
                    <th>Solución en el nuevo flujo</th>
                    <th>Página implicada</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>La admisión no funciona como un hub central.</td>
                    <td><span className="badge red">Alta</span></td>
                    <td>Crear una puerta de entrada única que derive por tipo de ingreso.</td>
                    <td><code>/admision/</code></td>
                  </tr>
                  <tr>
                    <td>Los usuarios deben interpretar URLs y menús históricos.</td>
                    <td><span className="badge red">Alta</span></td>
                    <td>Usar nombres comprensibles y rutas semánticas.</td>
                    <td>Todo el sitio</td>
                  </tr>
                  <tr>
                    <td>Información práctica mezclada con contenido institucional.</td>
                    <td><span className="badge blue">Media</span></td>
                    <td>Separar Vida Humboldt de Institución.</td>
                    <td><code>/vida-humboldt/</code></td>
                  </tr>
                  <tr>
                    <td>Costos, requisitos y cronogramas no siguen una secuencia.</td>
                    <td><span className="badge red">Alta</span></td>
                    <td>Presentarlos como pasos de decisión dentro del flujo de admisión.</td>
                    <td>Subrutas de admisión</td>
                  </tr>
                  <tr>
                    <td>Las páginas aspiracionales no conducen a una acción.</td>
                    <td><span className="badge blue">Media</span></td>
                    <td>Añadir CTAs contextuales hacia contacto o proceso.</td>
                    <td>Intercambios, BBZ, bachillerato</td>
                  </tr>
                  <tr>
                    <td>Familias actuales compiten con usuarios de captación.</td>
                    <td><span className="badge blue">Media</span></td>
                    <td>Crear accesos rápidos visibles y consistentes.</td>
                    <td>Header, inicio y Vida Humboldt</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section" id="prioridades">
          <div className="inner">
            <div className="section-head" data-reveal>
              <div>
                <div className="eyebrow">05 · Requisitos de UX</div>
                <h2>Principios para implementar el user flow</h2>
              </div>
              <p>Estas reglas deben guiar wireframes, navegación, contenido y medición.</p>
            </div>
            <div className="priority-grid">
              <article className="priority" data-reveal>
                <b>01</b>
                <h3>CTA persistente</h3>
                <p>“Admisión” debe permanecer visible en desktop y móvil desde las páginas de captación.</p>
              </article>
              <article className="priority" data-reveal style={{ "--d": "0.12s" }}>
                <b>02</b>
                <h3>Máximo 2 clics</h3>
                <p>Calendario, contacto, costos y requisitos deben resolverse con una navegación corta.</p>
              </article>
              <article className="priority" data-reveal style={{ "--d": "0.24s" }}>
                <b>03</b>
                <h3>Decisiones explícitas</h3>
                <p>Los hubs deben preguntar o mostrar claramente qué camino corresponde a cada usuario.</p>
              </article>
              <article className="priority" data-reveal style={{ "--d": "0.36s" }}>
                <b>04</b>
                <h3>Medición por etapa</h3>
                <p>Registrar entrada, exploración, clic en CTA, inicio de formulario y envío exitoso.</p>
              </article>
            </div>
            <div className="footer" data-reveal style={{ marginTop: 28 }}>
              <div>
                <strong>Resultado esperado</strong>
                <p>
                  Una arquitectura que no solo organiza páginas, sino que conduce a cada
                  usuario desde su intención inicial hasta una respuesta o conversión concreta.
                </p>
              </div>
              <span className="chip" style={{ background: "#fff", color: "#111c2d", border: "none" }}>
                User flow validado → Wireframes
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
