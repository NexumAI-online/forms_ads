# Nexum AI — Landing de Cualificación

Landing independiente cuyo único objetivo es capturar **leads cualificados** que
quieren agendar una llamada de diagnóstico con Nexum AI.

> **Intencional:** no hay video, no hay testimonios, no hay VSL. **El form ES la
> landing.** La persona llega "caliente" (Meta Ads, VSL, link en bio) y solo
> necesita un proceso fluido para dejar sus datos.

Inspiración estructural: el form de Typeform / skoolscaling.io (limpieza, foco,
cero distracciones), con la identidad de marca 100% de Nexum AI.

---

## Cómo correr el proyecto

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción
npm start        # servir el build
```

### Verificación E2E (opcional)

Con el dev server levantado, en otra terminal:

```bash
node scripts/verify.mjs
```

Recorre el form de punta a punta (desktop + mobile) usando el Chrome del sistema,
guarda screenshots en `scripts/shots/` y valida: navegación, gating de
validación, persistencia en `localStorage`, recuperación tras refresh, pantalla
de éxito y el log del lead en consola. Requiere `puppeteer-core` (ya incluido
como devDependency) y Google Chrome instalado.

---

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **TailwindCSS** (colores de marca como utilities en `tailwind.config.ts`)
- **Framer Motion** (transición entre pasos, check animado del éxito)
- **React Hook Form + Zod** (`mode: onChange`, validación por paso)
- **Radix UI Select** (industria + código de país)
- **Lucide React** (iconos — sin emojis, salvo el 🎯 del paso 3)

La fuente de marca es **Helvetica Neue** (primera en el stack de Tailwind); se
carga **Inter** vía `next/font/google` como fallback elegante para dispositivos
que no la tengan.

---

## Estructura de los pasos

Form multi-step de **3 pasos** + pantalla de éxito (sin redirect):

| Paso | Label          | Campos                                                            |
| ---- | -------------- | ----------------------------------------------------------------- |
| 1    | Tus datos      | Nombre, Email, WhatsApp (selector de país, default `+598`)        |
| 2    | Tu negocio     | Empresa, Sitio/Instagram (opcional), Industria (Select)           |
| 3    | Cualificación  | Facturación (radio), Áreas de IA (checkbox múltiple), Timeline (radio), Contexto (textarea opcional, máx. 500) |

- Barra de progreso animada (33 % → 66 % → 100 %).
- No se puede avanzar si el paso actual tiene errores.
- El progreso se guarda en `localStorage` (`nexum_form_progress`) al navegar; si
  se refresca, se recupera.
- Al enviar: se loguea el lead en consola, se guarda en `localStorage`
  (`nexum_qualified_lead`) con `timestamp` + `source`, se limpia el progreso y se
  muestra la pantalla de éxito.

### Mapa de archivos

```
src/
├── app/
│   ├── layout.tsx        # fonts, metadata SEO/OG, lang="es", icon.svg
│   ├── page.tsx          # layout split (desktop) / stack (mobile)
│   └── globals.css       # tokens CSS + .brand-gradient(-text) + reduced-motion
├── components/
│   ├── brand/            # Logo, GlowBackground, BrandFooter
│   ├── form/             # ProgressBar, Steps 1-3, Custom Radio/Checkbox,
│   │                     # IndustrySelect, fields, NavigationButtons, SuccessScreen
│   └── landing/          # LeftPanel (copy), RightPanel (orquestador del form)
└── lib/
    ├── validations.ts    # Zod schemas por paso + opciones (single source of truth)
    ├── countries.ts      # códigos de país del WhatsApp
    ├── analytics.ts      # stub de tracking
    └── utils.ts          # cn()
```

---

## Cómo integrar el webhook del form (futuro)

El submit final vive en `src/components/landing/RightPanel.tsx`, función
`handleFinalSubmit`. Ahí está el punto de integración marcado con `TODO`:

```ts
// 5. TODO: integración real con backend / webhook
// await fetch("/api/lead", { method: "POST", body: JSON.stringify(payload) });
```

Opciones:

1. **API route de Next.js** — creá `src/app/api/lead/route.ts` con un handler
   `POST` que reciba el `payload` y lo reenvíe a tu CRM / n8n / Make / Sheets.
2. **Webhook directo** — reemplazá la URL por tu endpoint (n8n, Zapier, etc.).

El `payload` ya incluye todos los campos cualificados + `timestamp` + `source`.

### Analytics

`src/lib/analytics.ts` es un stub que loguea a consola. Los eventos ya están
cableados: `page_view`, `form_started`, `form_step_2_completed`,
`qualified_lead_submitted`. Para activar Meta Pixel / GA, descomentá las líneas
`window.fbq` / `window.gtag` (marcadas con `// TODO: integrar pixel real`).

---

## Cómo agregar / quitar campos

1. **Schema:** agregá/quitá el campo en el `stepNSchema` correspondiente en
   `src/lib/validations.ts`, y actualizá `STEP_FIELDS` (lista usada para validar
   por paso antes de avanzar).
2. **Opciones (radio/checkbox/select):** las listas (`INDUSTRY_OPTIONS`,
   `REVENUE_OPTIONS`, `AREA_OPTIONS`, `TIMELINE_OPTIONS`) viven en el mismo archivo
   — son la única fuente de verdad.
3. **UI:** sumá/sacá el `<input>` / `<CustomRadioGroup>` / `<CustomCheckboxGroup>`
   en el `StepN*.tsx` correspondiente, con su `FieldLabel` + `FieldError`.
4. **`defaultValues`:** ajustá los valores por defecto en `RightPanel.tsx`.

---

## Assets de marca

En `public/brand/` están los SVG oficiales (`logo-nexum-light.svg`,
`favicon-light.svg`, etc.) copiados desde la carpeta de identidad de Nexum.

- **`og-image.jpg`** — referenciado en la metadata pero **falta el asset**.
  Agregá `public/brand/og-image.jpg` (1200×630) para que las OG cards se vean bien.
