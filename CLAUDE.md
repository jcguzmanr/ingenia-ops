# DocsGenerator — Ingenia Latam Landing Pages

## Qué es este proyecto
Generador de landing pages con branding Ingenia para reuniones, comités y presentaciones.
Cada página vive en `/content/{slug}.json` y se renderiza en `/{slug}`.
Deploy en Vercel. Links sueltos para usar en reuniones.

---

## Flujo de trabajo

1. **JC pasa texto libre** (notas, bullets, estructura de presentación)
2. **Claude lo transforma** en un archivo `content/{slug}.json` siguiendo el schema
3. **Next.js renderiza** automáticamente en `/{slug}`
4. **Push a Vercel** → link listo

---

## Reglas para generar contenido

### Al recibir texto de JC:
1. Leer `CONTENT-FORMAT.md` para el schema JSON completo
2. Identificar secciones naturales del texto
3. Asignar un `layout` a cada sección según su naturaleza:
   - Presentación/intro con tarjetas → `hero`
   - Conceptos numerados (2-3) → `pillars`
   - Antes/después o sí/no → `comparison`
   - Ejes o áreas con detalle → `columns`
   - Proceso con pasos → `timeline`
   - Conclusión/cierre → `closing`
   - Ejemplos válido/no válido → `examples`
4. Extraer quotes relevantes del texto para cada frame
5. Generar el JSON completo y guardarlo en `content/`

### Convenciones:
- **slug:** kebab-case, descriptivo (`comite-01`, `pipeline-q2`, `propuesta-vitapro`)
- **ids:** kebab-case, únicos dentro del documento
- **colores:** usar siempre de la paleta Ingenia (`#ff110a`, `#ff5800`, `#ff9400`, `#666666`)
- **texto:** respetar el tono ejecutivo del contenido original

---

## Stack técnico

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS 4
- next-themes (dark/light mode)
- Content: JSON files en `/content/`

## Estructura de archivos clave

```
content/           → JSON files (un archivo = una landing page)
src/app/[slug]/    → Dynamic route renderer
src/components/    → UI components
src/lib/types.ts   → Content schema types
src/lib/content.ts → Content reader
```

---

## Diseño visual

- Ver `visual-guidelines.md` para paleta, tipografía y tokens
- **Dark mode** es el default (fondo `#111111`)
- **Light mode** disponible via toggle (fondo `#ffffff`)
- Fonts: Space Grotesk (headings) + DM Sans (body) via Google Fonts
- Cards: fondo semitransparente, borde sutil naranja, radius 12px
- Sidebar: navegación multinivel, scroll sync, colapsable

---

## Comandos

```bash
npm run dev    # Desarrollo local
npm run build  # Build para producción
npm run start  # Servir build
```
