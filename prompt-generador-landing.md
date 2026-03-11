# PROMPT: Genera un landing interactivo tipo presentación para el Comité 01 de Ingenia Latam

## Instrucción

Genera un archivo HTML único (single-file, sin dependencias externas salvo Google Fonts) que funcione como una **presentación interactiva tipo landing page** para el primer Comité Consultivo Estratégico de Ingenia Latam.

El usuario navega entre secciones (frames) con scroll o con un nav lateral/superior. Cada frame ocupa el viewport completo o casi completo. El tono visual es ejecutivo, limpio, oscuro con acentos cálidos.

---

## LINEAMIENTOS GRÁFICOS (obligatorios)

```css
:root {
  --color-primary:   #ff110a;
  --color-secondary: #ff5800;
  --color-accent:    #ff9400;
  --color-white:     #ffffff;
  --color-light:     #eeeeee;
  --color-text:      #1a1a1a;
  --color-muted:     #666666;
  --color-dark-bg:   #111111;
  --font-heading: 'Space Grotesk', 'Trebuchet MS', sans-serif;
  --font-body:    'DM Sans', 'Segoe UI', Arial, sans-serif;
  --radius:       8px;
  --shadow:       0 2px 12px rgba(0,0,0,0.08);
}
```

### Fonts (incluir en head)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap" rel="stylesheet">
```

### Reglas de color
- Fondo principal: `#111111` (dark) o `#1a1a1a`
- Texto principal: `#ffffff` sobre fondo oscuro
- Acentos: usar `#ff110a` para títulos principales, `#ff5800` para subtítulos/bordes, `#ff9400` para highlights/badges
- Máximo 3 colores por vista
- Gradientes permitidos: `linear-gradient(135deg, #ff110a, #ff5800)` y `linear-gradient(135deg, #ff5800, #ff9400)`
- Cards: fondo semi-transparente `rgba(255,255,255,0.05)`, borde `1px solid rgba(255,88,0,0.15)`, border-radius 8-12px

### Logo mark
- Punto circular con gradiente: `radial-gradient(circle at 40% 40%, #FF6D00, #E53935)`, diámetro ~28px
- Al lado: texto "INGENIA" en Space Grotesk 700, color blanco

---

## ESTRUCTURA Y CONTENIDO (JSON)

```json
{
  "presentation": {
    "title": "Comité 01 — Ingenia Latam",
    "subtitle": "Primer Comité Consultivo Estratégico",
    "presenter": "Juan Carlos Guzmán",
    "role": "Director de Operaciones Consultivas & Pipeline",
    "date": "Marzo 2026"
  },
  "navigation": {
    "type": "side-dots",
    "description": "Puntos laterales fijos a la derecha, uno por frame. Click para saltar. El activo se ilumina con --color-primary."
  },
  "frames": [
    {
      "id": "intro",
      "number": 0,
      "title": "Juan Carlos Guzmán",
      "subtitle": "Primera semana en Ingenia",
      "layout": "hero-center",
      "content": {
        "headline": "Director de Operaciones Consultivas & Pipeline",
        "intro_text": "Antes de arrancar, quiero presentarme bien porque es la primera vez que nos sentamos en este formato.",
        "cards_title": "Primera semana — Lo que hice",
        "cards": [
          {
            "icon": "📄",
            "title": "Documentos Fundacionales",
            "items": [
              "Estudié los 6 documentos del modelo consultivo",
              "Leí el Manual del Consultor Ingenia (30 capítulos)",
              "Interioricé el modelo: negocio → marca → comunicación → creatividad"
            ]
          },
          {
            "icon": "🔧",
            "title": "Herramientas Operativas",
            "items": [
              "Arranqué implantación de ClickUp: diagnóstico, features, adopción interna/externa, integraciones",
              "Diseñé el sistema de este comité (estructura, roles, reglas)"
            ]
          },
          {
            "icon": "🤝",
            "title": "Pipeline & Cuentas",
            "items": [
              "Participé en reunión estratégica con CEO de Trupal",
              "Abrí expedientes de prospección: Trupal, Vitapro, MSI",
              "Produje hipótesis de valor y acta consultiva para MSI (primer ejercicio real del flujo)"
            ]
          }
        ],
        "closing_quote": "No les cuento esto para impresionar. Les cuento para que vean que estoy entrando con sistema, no con improvisación."
      }
    },
    {
      "id": "apertura",
      "number": 1,
      "title": "¿Para qué estamos aquí?",
      "subtitle": "Apertura del Comité",
      "layout": "three-pillars",
      "content": {
        "headline": "Este comité no es un status operativo.",
        "sub_headline": "Es un espacio para tomar decisiones que protejan el modelo consultivo y el crecimiento de Ingenia.",
        "pillars": [
          {
            "number": "01",
            "word": "Decidir",
            "description": "no informar",
            "color": "#ff110a"
          },
          {
            "number": "02",
            "word": "Proteger",
            "description": "cuentas, modelo, equipo",
            "color": "#ff5800"
          },
          {
            "number": "03",
            "word": "Crecer",
            "description": "pipeline, oportunidades, expansión",
            "color": "#ff9400"
          }
        ],
        "closing_quote": "Mi responsabilidad no es revisar tareas. Es asegurar que operemos como un sistema consultivo que protege cuentas, talento y crecimiento."
      }
    },
    {
      "id": "contexto",
      "number": 2,
      "title": "De dónde venimos → A dónde vamos",
      "subtitle": "Contexto de transición",
      "layout": "two-columns-comparison",
      "content": {
        "left_column": {
          "label": "ANTES",
          "color": "#666666",
          "items": [
            "Operación reactiva en algunas cuentas",
            "La estrategia se hacía pero no siempre bajaba con orden",
            "Sin roadmap, la ejecución se dispersaba",
            "Las cuentas dependían de personas, no de sistema"
          ]
        },
        "right_column": {
          "label": "AHORA",
          "color": "#ff5800",
          "items": [
            "Modelo consultivo con gobernanza: negocio → marca → comunicación → creatividad",
            "Director de Operaciones como guardián del sistema",
            "Roadmap obligatorio en cuentas estratégicas",
            "Comité como espacio de decisión recurrente"
          ]
        },
        "closing_quote": "Ingenia no vende piezas. Gobierna estrategia, comunicación y crecimiento de negocio."
      }
    },
    {
      "id": "rol",
      "number": 3,
      "title": "Mi rol concreto",
      "subtitle": "Director de Operaciones Consultivas & Pipeline",
      "layout": "three-columns-detail",
      "content": {
        "columns": [
          {
            "title": "Gobernanza de Cuentas",
            "color": "#ff110a",
            "items": [
              "Roadmap por cuenta estratégica",
              "KPIs y seguimiento",
              "Anticipar riesgos"
            ]
          },
          {
            "title": "Sistema Consultivo",
            "color": "#ff5800",
            "items": [
              "Conectar estrategia ↔ ejecución",
              "Proteger carga del equipo",
              "Calidad del entregable estratégico"
            ]
          },
          {
            "title": "Crecimiento de Negocio",
            "color": "#ff9400",
            "items": [
              "Pipeline visible y gestionado",
              "Oportunidades fuera de fee identificadas",
              "Prospectos con proceso claro"
            ]
          }
        ],
        "closing_quote": "Mi trabajo se divide en tres ejes: que las cuentas tengan sistema, que el modelo se cumpla, y que el negocio crezca."
      }
    },
    {
      "id": "caso-escuela",
      "number": 4,
      "title": "Caso de aprendizaje",
      "subtitle": "¿Qué pasó y qué aprendimos?",
      "layout": "timeline-plus-table",
      "content": {
        "timeline": {
          "description": "Línea horizontal con 4 etapas. Las que fallaron tienen indicador rojo.",
          "steps": [
            { "label": "Estrategia", "status": "ok", "detail": "Se hizo bien el diagnóstico y la estrategia" },
            { "label": "Roadmap", "status": "fail", "detail": "No se tradujo en un plan con fases, tiempos y responsables" },
            { "label": "Ejecución", "status": "fail", "detail": "La ejecutiva quedó sola resolviendo día a día" },
            { "label": "Medición", "status": "fail", "detail": "No hubo ciclo de aprendizaje ni retroalimentación" }
          ]
        },
        "lessons_table": {
          "headers": ["Lo que faltó", "Lo que ahora existe"],
          "rows": [
            ["Roadmap post-estrategia", "Roadmap obligatorio por cuenta"],
            ["Gobernanza de cuenta", "Comité + seguimiento mensual"],
            ["Roles definidos en ejecución", "Director de Ops custodia el sistema"],
            ["Medición de impacto", "KPIs consultivos, no solo de entrega"]
          ]
        },
        "speech": "No cuento esto para señalar a nadie. Lo cuento porque es exactamente el tipo de situación que mi rol existe para prevenir. La estrategia estaba bien. Lo que faltó fue el sistema que conecta estrategia con ejecución.",
        "closing_quote": "Mi rol existe para que esto no vuelva a pasar."
      }
    },
    {
      "id": "reglas",
      "number": 5,
      "title": "Reglas del comité",
      "subtitle": "Lo que sí y lo que no",
      "layout": "two-columns-yes-no",
      "content": {
        "yes_column": {
          "label": "ESTE COMITÉ SÍ",
          "color": "#ff5800",
          "items": [
            "Decide dirección estratégica",
            "Protege cuentas y modelo",
            "Revisión Pipeline y crecimiento",
            "Anticipa riesgos"
          ]
        },
        "no_column": {
          "label": "ESTE COMITÉ NO",
          "color": "#666666",
          "items": [
            "Revisa piezas o campañas",
            "Hace status de tareas",
            "Entra a detalle operativo",
            "Resuelve urgencias del día"
          ]
        },
        "closing_quote": "Si en algún momento este comité se vuelve táctico, yo lo voy a subir. No por jerarquía, sino porque ese es mi trabajo."
      }
    },
    {
      "id": "cierre",
      "number": 6,
      "title": "Lo que queda instalado hoy",
      "subtitle": "Cierre",
      "layout": "three-blocks-final",
      "content": {
        "blocks": [
          {
            "number": "1",
            "title": "Gobernanza",
            "description": "Las cuentas deben tener sistema. Roadmap + roles + seguimiento.",
            "color": "#ff110a"
          },
          {
            "number": "2",
            "title": "Modelo Consultivo",
            "description": "Estrategia → roadmap → campañas. No al revés. Nunca más al revés.",
            "color": "#ff5800"
          },
          {
            "number": "3",
            "title": "Crecimiento",
            "description": "Pipeline visible. Proceso claro. Revisión Pipeline en ClickUp — próxima sesión.",
            "color": "#ff9400"
          }
        ],
        "final_quote": "El objetivo no es acelerar la ejecución. Es reducir el riesgo de tomar malas decisiones.",
        "model_flow": "NEGOCIO → MARCA → COMUNICACIÓN → CREATIVIDAD"
      }
    }
  ],
  "design_specs": {
    "general": {
      "background": "#111111",
      "text_color": "#ffffff",
      "muted_text": "#666666",
      "section_height": "100vh",
      "max_content_width": "1100px",
      "padding": "60px",
      "transition": "smooth scroll with snap"
    },
    "typography": {
      "titles": "Space Grotesk 700, 2.5-3rem",
      "subtitles": "Space Grotesk 500, 1.3rem, color --color-muted",
      "body": "DM Sans 400, 1rem",
      "quotes": "DM Sans 400 italic, 1.1rem, border-left 3px solid --color-secondary",
      "numbers_big": "Space Grotesk 700, 4rem, color con gradiente"
    },
    "cards": {
      "background": "rgba(255,255,255,0.04)",
      "border": "1px solid rgba(255,88,0,0.12)",
      "border_radius": "12px",
      "padding": "24px",
      "hover": "border-color rgba(255,88,0,0.3), slight translateY(-2px)"
    },
    "navigation": {
      "type": "fixed dots on right side",
      "dot_size": "10px",
      "active_color": "#ff110a",
      "inactive_color": "rgba(255,255,255,0.2)",
      "labels_on_hover": true
    },
    "animations": {
      "entrance": "fade-in-up on scroll into view, stagger children 100ms",
      "quotes": "fade in with slight delay after content",
      "timeline_steps": "sequential reveal left to right"
    },
    "responsive": {
      "mobile_breakpoint": "768px",
      "stack_columns_on_mobile": true,
      "reduce_font_sizes_mobile": true
    }
  }
}
```

---

## INSTRUCCIONES ADICIONALES PARA EL AI

1. **Single file HTML** — todo CSS y JS inline. Sin frameworks. Vanilla.
2. **Scroll snap** — cada frame ocupa 100vh con `scroll-snap-type: y mandatory`
3. **Navegación por dots** — puntos fijos en el lado derecho, click para navegar, highlight del activo con IntersectionObserver
4. **Las citas (closing_quote)** — van al fondo de cada frame, con borde izquierdo naranja, tipografía italic, aparecen con un leve delay
5. **El timeline del caso escuela** — línea horizontal con nodos. Los nodos "ok" tienen borde verde/blanco, los "fail" tienen borde `#ff110a` con ícono X
6. **Las tarjetas de la primera semana** — 3 cards en fila, con ícono grande arriba, título en bold, lista de items debajo
7. **Los pilares (frame 1)** — números grandes (01, 02, 03) con el color asignado, palabra en bold grande, descripción debajo en muted
8. **Animaciones sutiles** — no exagerar. Fade in + translateY al entrar en viewport. Transiciones suaves.
9. **Footer mínimo** — al final, pequeño: "Ingenia Latam · Comité Consultivo Estratégico · Marzo 2026"
10. **Keyboard navigation** — flechas arriba/abajo para cambiar de frame
