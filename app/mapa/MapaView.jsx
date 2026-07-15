"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const TREE = {
  id: "entrada",
  label: "Búsqueda / Entrada",
  children: [
    {
      id: "inicio",
      label: "Inicio",
      children: [
        {
          id: "institucion",
          label: "Institución",
          hub: true,
          children: [
            { id: "bienvenida", label: "Bienvenida" },
            { id: "nosotros", label: "Nosotros" },
            { id: "historia", label: "Historia" },
            { id: "proyecto", label: "Proyecto educativo" },
            { id: "campus", label: "Campus" },
            { id: "certificaciones", label: "Certificaciones" },
          ],
        },
        {
          id: "academica",
          label: "Propuesta Académica",
          hub: true,
          children: [
            { id: "kindergarten", label: "Kindergarten" },
            { id: "primaria", label: "Primaria" },
            { id: "secundaria", label: "Secundaria" },
            { id: "bachillerato", label: "Bachillerato" },
            {
              id: "bbz",
              label: "Instituto BBZ",
              children: [
                { id: "dual", label: "Sistema dual" },
                { id: "carreras", label: "Carreras" },
                { id: "alemania", label: "Oportunidades en Alemania" },
              ],
            },
          ],
        },
        {
          id: "admision",
          label: "Admisión",
          hub: true,
          children: [
            {
              id: "adm-kinder",
              label: "Kindergarten",
              children: [
                { id: "proceso", label: "Proceso" },
                { id: "requisitos", label: "Requisitos" },
                { id: "costos", label: "Costos" },
              ],
            },
            { id: "lateral", label: "Ingreso lateral" },
            { id: "cronograma", label: "Cronograma" },
            {
              id: "contacto",
              label: "Contacto",
              children: [
                { id: "formulario", label: "Formulario" },
                { id: "visita", label: "Agendar visita" },
                { id: "llamada", label: "Llamada" },
              ],
            },
          ],
        },
        {
          id: "vida",
          label: "Vida Humboldt",
          hub: true,
          children: [
            { id: "calendario", label: "Calendario escolar" },
            { id: "extracurriculares", label: "Extracurriculares" },
            { id: "bienestar", label: "Bienestar" },
            { id: "intercambios", label: "Intercambios" },
            { id: "proyectos", label: "Proyectos" },
          ],
        },
        {
          id: "comunidad",
          label: "Comunidad",
          hub: true,
          children: [
            {
              id: "alumni",
              label: "Alumni",
              children: [
                { id: "datos", label: "Actualizar datos" },
                { id: "historias", label: "Historias" },
              ],
            },
            {
              id: "publicaciones",
              label: "Publicaciones",
              children: [
                { id: "klick", label: "Revista Klick" },
                { id: "noticias", label: "Noticias" },
              ],
            },
          ],
        },
      ],
    },
  ],
};

function collectEdges(node, edges = []) {
  (node.children || []).forEach((child) => {
    edges.push([node.id, child.id]);
    collectEdges(child, edges);
  });
  return edges;
}

function Branch({ node, depth = 0 }) {
  return (
    <div className="branch">
      <span
        className={`pill${node.hub ? " hub" : ""}`}
        data-id={node.id}
        style={{ "--d": `${depth * 0.14}s` }}
      >
        {node.label}
      </span>
      {node.children?.length ? (
        <div className="children">
          {node.children.map((child) => (
            <div className="leaf" key={child.id}>
              <Branch node={child} depth={depth + 1} />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function MapaView() {
  const canvasRef = useRef(null);
  const svgRef = useRef(null);
  const [paths, setPaths] = useState([]);
  const animated = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const edges = collectEdges(TREE);

    const draw = () => {
      const crect = canvas.getBoundingClientRect();
      const next = [];
      edges.forEach(([parentId, childId]) => {
        const pe = canvas.querySelector(`[data-id="${parentId}"]`);
        const ce = canvas.querySelector(`[data-id="${childId}"]`);
        if (!pe || !ce) return;
        const pr = pe.getBoundingClientRect();
        const cr = ce.getBoundingClientRect();
        const x1 = pr.right - crect.left;
        const y1 = pr.top + pr.height / 2 - crect.top;
        const x2 = cr.left - crect.left;
        const y2 = cr.top + cr.height / 2 - crect.top;
        const mx = (x1 + x2) / 2;
        next.push(`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);
      });
      setPaths(next);
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    window.addEventListener("resize", draw);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", draw);
    };
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !paths.length) return;
    const els = svg.querySelectorAll("path");
    if (animated.current) {
      els.forEach((p) => {
        p.style.strokeDasharray = "";
        p.style.strokeDashoffset = "";
        p.style.transition = "";
      });
      return;
    }
    animated.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    els.forEach((p, i) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = len;
      p.style.transition = `stroke-dashoffset .9s cubic-bezier(.22,1,.36,1) ${0.2 + i * 0.04}s`;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          p.style.strokeDashoffset = 0;
        })
      );
    });
  }, [paths]);

  return (
    <div className="mp">
      <header>
        <div className="brand">
          <strong>Colegio Alexander von Humboldt</strong>
          <span>Mapa del sitio · Fase 1</span>
        </div>
        <nav>
          <Link href="/">← Inicio</Link>
          <Link href="/propuesta">Propuesta</Link>
          <Link href="/flujo">User Flow</Link>
        </nav>
      </header>

      <div className="intro">
        <div>
          <div className="eyebrow">Arquitectura SEO · Diagrama de nodos</div>
          <h1>El nuevo mapa del sitio, de un vistazo.</h1>
          <p>
            Desde el punto de entrada hasta cada página del núcleo: los cinco
            pilares estratégicos organizan las 40 URLs de la Fase 1.
          </p>
        </div>
        <div className="legend">
          <span className="pill">Página</span>
          <span className="pill hub">Pilar estratégico</span>
        </div>
      </div>
      <div className="scroll-hint">Desliza horizontalmente para explorar el mapa →</div>

      <div className="map-scroll">
        <div className="map-canvas" ref={canvasRef}>
          <svg className="lines" ref={svgRef} aria-hidden="true">
            {paths.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </svg>
          <Branch node={TREE} />
        </div>
      </div>
    </div>
  );
}
