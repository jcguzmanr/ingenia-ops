# Content Format — DocsGenerator

Cada landing page es un archivo JSON en `/content/{slug}.json`.

---

## Schema principal

```json
{
  "meta": {
    "title": "Título del documento",
    "subtitle": "Subtítulo descriptivo",
    "presenter": "Nombre (opcional)",
    "role": "Cargo (opcional)",
    "date": "Mes Año",
    "slug": "slug-del-documento"
  },
  "frames": [
    { "id": "...", "title": "...", "layout": "...", "content": {...} }
  ]
}
```

---

## Layouts disponibles

### 1. `hero`
Sección principal con headline, texto intro y tarjetas opcionales.

```json
{
  "id": "intro",
  "title": "Título",
  "subtitle": "Subtítulo opcional",
  "layout": "hero",
  "content": {
    "headline": "Frase principal en bold",
    "introText": "Párrafo de contexto",
    "cards": [
      {
        "icon": "emoji",
        "title": "Nombre tarjeta",
        "items": ["Punto 1", "Punto 2"]
      }
    ]
  },
  "quote": "Cita de cierre opcional"
}
```

### 2. `pillars`
2-3 conceptos numerados con palabra clave y descripción.

```json
{
  "layout": "pillars",
  "content": {
    "headline": "Frase de apertura",
    "subHeadline": "Frase de soporte",
    "pillars": [
      {
        "number": "01",
        "word": "Concepto",
        "description": "detalle corto",
        "color": "#ff110a"
      }
    ],
    "note": "Nota adicional opcional"
  }
}
```

### 3. `comparison`
Dos columnas enfrentadas (antes/después, sí/no, pros/contras).

```json
{
  "layout": "comparison",
  "content": {
    "leftColumn": {
      "label": "ANTES",
      "color": "#666666",
      "items": ["Item 1", "Item 2"]
    },
    "rightColumn": {
      "label": "AHORA",
      "color": "#ff5800",
      "items": ["Item 1", "Item 2"]
    },
    "detail": "Nota explicativa opcional"
  }
}
```

### 4. `columns`
2-3 columnas con título, color y lista de items.

```json
{
  "layout": "columns",
  "content": {
    "columns": [
      {
        "title": "Área",
        "color": "#ff110a",
        "items": ["Item 1", "Item 2"]
      }
    ],
    "note": "Nota opcional"
  }
}
```

### 5. `timeline`
Línea de tiempo horizontal con pasos + tabla de lecciones.

```json
{
  "layout": "timeline",
  "content": {
    "steps": [
      { "label": "Paso", "status": "ok|fail", "detail": "Descripción" }
    ],
    "lessonsTable": {
      "headers": ["Columna 1", "Columna 2"],
      "rows": [["Celda 1", "Celda 2"]]
    },
    "speech": "Texto de contexto"
  }
}
```

### 6. `closing`
Bloques finales con número, título y descripción.

```json
{
  "layout": "closing",
  "content": {
    "blocks": [
      {
        "number": "1",
        "title": "Concepto",
        "description": "Detalle",
        "color": "#ff110a"
      }
    ],
    "speech": "Texto de cierre",
    "finalQuote": "Frase final",
    "modelFlow": "A → B → C → D"
  }
}
```

### 7. `examples`
Grid de ejemplos con indicador válido/no válido.

```json
{
  "layout": "examples",
  "content": {
    "examples": [
      {
        "label": "Tema válido",
        "text": "Texto del ejemplo en comillas",
        "explanation": "Por qué es o no válido",
        "valid": true
      }
    ]
  }
}
```

---

## Colores disponibles

| Color | HEX | Uso |
|-------|-----|-----|
| Rojo Ingenia | `#ff110a` | Primary, primer pilar/bloque |
| Naranja | `#ff5800` | Secondary, segundo pilar |
| Naranja claro | `#ff9400` | Accent, tercer pilar |
| Gris | `#666666` | Muted, columnas "antes"/negativas |
| Verde | `#4ade80` | Status OK en timeline, ejemplos válidos |

---

## Convenciones

- **slug:** kebab-case (`comite-01`, `propuesta-cliente`)
- **ids de frames:** kebab-case, únicos dentro del documento
- **quotes:** extraer frases clave del texto original
- **cards:** máximo 3-4 por fila
- **pillars:** máximo 3
- **columns:** máximo 3
- **examples:** pares (válido + no válido)
