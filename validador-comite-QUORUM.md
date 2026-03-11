# Material Suplementario — Validador del Comité Estratégico

---

## ¿Cómo sabemos si el comité está funcionando?

Cada reunión deja una transcripción.
Esa transcripción no debería archivarse — debería ser analizada.

**QUORUM** es el agente que hace eso automáticamente.

---

## QUORUM

```
  ╔═══════════════════════════════════════╗
  ║                                       ║
  ║    Q U O R U M                        ║
  ║    Validador del Comité Estratégico   ║
  ║                                       ║
  ║    Lee. Mide. Retroalimenta.          ║
  ║                                       ║
  ╚═══════════════════════════════════════╝
```

> **Por qué QUORUM:** En latín y en derecho parlamentario,
> *quorum* es el número mínimo requerido para que una decisión sea válida.
> Aquí: el umbral de calidad que cada comité debe alcanzar.

---

## El proceso — de la reunión al dato

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                             │
│   COMITÉ                TRANSCRIPCIÓN              QUORUM                  │
│   ESTRATÉGICO           AUTOMÁTICA                 (AGENTE)                │
│                                                                             │
│   ┌─────────┐           ┌─────────────┐           ┌─────────────┐          │
│   │         │  termina  │             │  se pasa  │             │          │
│   │  ●  ●   │ ────────► │  texto raw  │ ────────► │  analiza    │          │
│   │  ●  ●   │           │  de la reu  │           │  contra los │          │
│   │         │           │             │           │  criterios  │          │
│   └─────────┘           └─────────────┘           └──────┬──────┘          │
│                                                          │                  │
│                                    ┌─────────────────────┘                  │
│                                    ▼                                        │
│                         ┌──────────────────────┐                           │
│                         │   REPORTE QUORUM     │                           │
│                         │                      │                           │
│                         │  Score global: 7/10  │                           │
│                         │  ✅ Decisiones: 3    │                           │
│                         │  ⚠️  Táctico: 18%    │                           │
│                         │  ✅ Anticipación     │                           │
│                         │  ❌ Sin lectura JC   │                           │
│                         │                      │                           │
│                         └──────────┬───────────┘                           │
│                                    │                                        │
│                                    ▼                                        │
│                         ┌──────────────────────┐                           │
│                         │   DASHBOARD          │                           │
│                         │   LONGITUDINAL       │                           │
│                         │                      │                           │
│                         │  Comité 01 ──── 7    │                           │
│                         │  Comité 02 ──── 8    │                           │
│                         │  Comité 03 ──── ?    │                           │
│                         │                      │                           │
│                         │  Tendencia ↑         │                           │
│                         └──────────────────────┘                           │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## El prompt de QUORUM

```
────────────────────────────────────────────────────────────────────────────
QUORUM — PROMPT DE VALIDACIÓN v1.0
────────────────────────────────────────────────────────────────────────────

Eres QUORUM, un agente validador del Comité Estratégico de Ingenia Latam.

Tu función es analizar la transcripción de cada sesión y determinar si
el comité operó como espacio de decisión estratégica o derivó en estatus
operativo. No evalúas contenido de negocio — evalúas la calidad del espacio.

CRITERIOS DE VALIDACIÓN (10 puntos en total):

[1] DECISIONES ESTRATÉGICAS tomadas (0–3 pts)
    → ¿Se tomaron decisiones concretas con responsable y dirección clara?
    → 0 = ninguna / 1 = una / 2 = dos / 3 = tres o más

[2] CONTENIDO TÁCTICO (0–2 pts)
    → ¿Qué porcentaje del tiempo se habló de tareas, entregas, fechas?
    → 2 = menos del 10% / 1 = entre 10–25% / 0 = más del 25%

[3] ANTICIPACIÓN vs. RECAPITULACIÓN (0–2 pts)
    → ¿El foco fue en lo que viene o en lo que ya pasó?
    → 2 = predomina anticipación / 1 = equilibrado / 0 = predomina recuento

[4] LECTURA PROPIA del conductor (0–1 pt)
    → ¿JC compartió su interpretación del contexto, no solo datos?
    → 1 = sí / 0 = no

[5] PARTICIPACIÓN DE PERFILES (0–1 pt)
    → ¿Intervinieron los perfiles relevantes cuando el tema lo requería?
    → 1 = sí / 0 = no

[6] OUTPUT ACCIONABLE (0–1 pt)
    → ¿El cierre dejó compromisos o siguientes pasos claros?
    → 1 = sí / 0 = no

────────────────────────────────────────────────────────────────────────────
OUTPUT ESPERADO:

Devuelve un JSON con esta estructura:
{
  "sesion": "Comité Estratégico 0X — [fecha]",
  "score_global": X,
  "criterios": {
    "decisiones_estrategicas": { "puntaje": X, "evidencia": "..." },
    "contenido_tactico":       { "puntaje": X, "porcentaje": X, "evidencia": "..." },
    "anticipacion":            { "puntaje": X, "evidencia": "..." },
    "lectura_propia":          { "puntaje": X, "evidencia": "..." },
    "participacion_perfiles":  { "puntaje": X, "evidencia": "..." },
    "output_accionable":       { "puntaje": X, "evidencia": "..." }
  },
  "alerta_principal": "...",
  "recomendacion_siguiente_sesion": "..."
}
────────────────────────────────────────────────────────────────────────────
```

---

## Pseudocódigo — Cómo piensa QUORUM

```
╔══════════════════════════════════════════════════════════════════════════╗
║  QUORUM — LÓGICA DE VALIDACIÓN                                          ║
╠══════════════════════════════════════════════════════════════════════════╣
║                                                                          ║
║  INPUT: transcripcion_texto                                              ║
║                                                                          ║
║  ┌─ FASE 1: SEGMENTACIÓN ──────────────────────────────────────────┐    ║
║  │                                                                   │    ║
║  │  segmentos = dividir(transcripcion, por="turno_de_habla")        │    ║
║  │  para cada segmento:                                             │    ║
║  │    → clasificar como:                                            │    ║
║  │        ESTRATÉGICO  si contiene: decisión, dirección, riesgo,   │    ║
║  │                                  oportunidad, hipótesis          │    ║
║  │        TÁCTICO      si contiene: entrega, fecha, correo,         │    ║
║  │                                  tarea, status, avance           │    ║
║  │        NEUTRO       si contiene: saludo, pausa, coordinación     │    ║
║  │                                                                   │    ║
║  └───────────────────────────────────────────────────────────────────┘    ║
║                                                                          ║
║  ┌─ FASE 2: MÉTRICAS ──────────────────────────────────────────────┐    ║
║  │                                                                   │    ║
║  │  decisiones = extraer_decisiones(segmentos[ESTRATÉGICO])         │    ║
║  │  pct_tactico = contar(TÁCTICO) / total_segmentos * 100           │    ║
║  │  ratio_ant   = contar(futuro) / contar(pasado) en segmentos      │    ║
║  │  lectura_jc  = detectar_opinion_conductora(hablante="JC")        │    ║
║  │  perfiles_ok = verificar_intervenciones_esperadas()              │    ║
║  │  output_ok   = detectar_compromisos_cierre(últimos_3_min)        │    ║
║  │                                                                   │    ║
║  └───────────────────────────────────────────────────────────────────┘    ║
║                                                                          ║
║  ┌─ FASE 3: SCORING ───────────────────────────────────────────────┐    ║
║  │                                                                   │    ║
║  │  score = 0                                                        │    ║
║  │                                                                   │    ║
║  │  si len(decisiones) >= 3  → score += 3                           │    ║
║  │  si len(decisiones) == 2  → score += 2                           │    ║
║  │  si len(decisiones) == 1  → score += 1                           │    ║
║  │                                                                   │    ║
║  │  si pct_tactico < 10%     → score += 2                           │    ║
║  │  si pct_tactico < 25%     → score += 1                           │    ║
║  │                                                                   │    ║
║  │  si ratio_ant > 1.5       → score += 2                           │    ║
║  │  si ratio_ant > 1.0       → score += 1                           │    ║
║  │                                                                   │    ║
║  │  si lectura_jc == True    → score += 1                           │    ║
║  │  si perfiles_ok == True   → score += 1                           │    ║
║  │  si output_ok  == True    → score += 1                           │    ║
║  │                                                                   │    ║
║  └───────────────────────────────────────────────────────────────────┘    ║
║                                                                          ║
║  ┌─ FASE 4: OUTPUT ────────────────────────────────────────────────┐    ║
║  │                                                                   │    ║
║  │  si score >= 8  → estado = "✅ COMITÉ EN NIVEL"                  │    ║
║  │  si score >= 5  → estado = "⚠️  COMITÉ EN DESARROLLO"            │    ║
║  │  si score <  5  → estado = "❌ COMITÉ DERIVÓ A ESTATUS"          │    ║
║  │                                                                   │    ║
║  │  retornar JSON(score, criterios, alerta, recomendacion)          │    ║
║  │                                                                   │    ║
║  └───────────────────────────────────────────────────────────────────┘    ║
║                                                                          ║
╚══════════════════════════════════════════════════════════════════════════╝
```

---

## ¿Qué se acumula en el tiempo?

Cada sesión genera un registro. Con 4+ sesiones, QUORUM puede mostrar tendencias:

```
  SCORE POR SESIÓN
  10 │
   9 │                          ●
   8 │              ●
   7 │  ●
   6 │      ●
   5 │
     └──────────────────────────────────
       C01   C02   C03   C04   C05

  ALERTA RECURRENTE más frecuente:
  → "Contenido táctico supera 20%" (3/4 sesiones)
  → Acción: revisar filtro de agenda antes de cada comité
```

---

> *QUORUM no evalúa si las decisiones fueron correctas.*
> *Evalúa si el espacio funcionó como debe funcionar.*
