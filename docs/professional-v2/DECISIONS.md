# Decisiones, alternativas y asuntos pendientes

## 1. Decisiones técnicas recomendadas

| ID | Recomendación | Alternativa | Motivo / estado |
|---|---|---|---|
| D-01 | Astro 7 prerenderizado | HTML plano; Next.js SSR | Sitio de contenido y portfolio; el wizard aislado es la única interacción compleja. Pendiente aprobación. |
| D-02 | Node 26.13.1 LTS local/CI; 26.x en Vercel | Node 24 LTS | Node 26 es LTS y Vercel anunció soporte el 29-10-2026; Astro 7.4 requiere Node ≥22.23.4. Revalidar parches/Node en Fase 3. |
| D-03 | TypeScript 6.0.3 mientras toolchain dependa API clásica | TypeScript 7.0.2 estable | TypeScript 7.0 está publicado pero la API de herramientas embebidas y typescript-eslint hacen recomendable 6.0 por ahora. Revaluar TS 7.1 estable. |
| D-04 | Tailwind CSS 4.3.5 mediante `@tailwindcss/vite` | CSS Modules/nativo; Tailwind 3 | Plugin oficial y tokens, con caveat de navegadores modernos. Confirmar target browser. |
| D-05 | Zod 4.6.7 para payload/contenido | Validaciones artesanales | Schema compartido cliente/build, confirmar integración con Astro Zod en scaffold. |
| D-06 | React solo en quote island | Wizard JavaScript nativo | Interacción multi-paso con estado complejo justifica isla delimitada; evitar SPA para todo el site. |
| D-07 | Content Collections desde Git | CMS/DB | Contenido pequeño, cambios revisados en Git y sin autoría editorial independiente aprobada. |
| D-08 | Demo transport sin red | API/proveedor real | No se ha aprobado destinatario, retención, política ni proveedor. |
| D-09 | Vercel candidato con salida estática | GitHub Pages/Cloudflare Pages | Buen encaje con Astro y PR previews, pero hosting/dominio/cuenta no aprobados. |
| D-10 | Inter + Space Grotesk en local | Google Fonts remoto/sistema | Licencia OFL consultada, descarga local evita terceros y reduce dependencia externa; derechos de activos sí siguen pendientes. |

## 2. Decisiones de producto pendientes

1. ¿La V2 representa una empresa real o sigue siendo un proyecto de portfolio demostrativo? Hasta respuesta, usar contenido conceptual rotulado como demo.
2. ¿Nombre de marca y logo actuales están autorizados para evolución profesional? ¿Qué créditos de proyecto deben seguir visibles?
3. ¿Quién aprueba las traducciones gallegas e inglesas y el texto legal?
4. ¿Qué imágenes originales tienen derechos reutilizables? ¿Quién puede autorizar otras fotos/renders?
5. ¿Portfolio inicial: solo demos conceptuales, obras verificadas o mezcla con etiquetas distintas?
6. ¿El wizard finalizará en simulación para la V2 o se autoriza envío real más adelante? Si se habilita real: proveedor, destinatario, retención, privacidad, anti-spam y responsable.
7. ¿Qué datos de contacto, teléfono, dirección, ubicación o dominio son reales y publicables? No reutilizar los datos potencialmente genéricos de V1.
8. ¿Prefijo español `/es/...` uniforme o rutas españolas sin prefijo (`/servicios`, `/trabajos`)? Propuesta actual: español sin prefijo; otros locales prefijados.
9. ¿Vercel es el host deseado, en qué cuenta/plan y qué dominio? No se necesita una respuesta para planificar localmente, sí para deploy.
10. ¿Se aprueba Space Grotesk + Inter y la paleta afinada por contraste, manteniendo el cobre original solo como relleno con texto carbón?

## 3. Riesgos y dependencias

- **Derechos de imágenes:** no reutilizar hasta confirmación; es el principal bloqueo visual.
- **Veracidad:** sin respuestas, portfolio/empresa deben seguir marcados demo y evitar claims que puedan confundir.
- **Traducciones:** tres idiomas multiplican la carga de revisión y pueden bloquear hreflang/sitemap.
- **Versiones recientes:** Astro 7.4, Tailwind 4 y Node 26 están vigentes; fijar versiones exactas y testear matriz real antes de iniciar contenido.
- **TypeScript 7:** latest stable no equivale a mejor integración; mantener 6 hasta soporte confirmado de Astro y lint.
- **Accesibilidad de wizard/gallery:** necesita E2E y prueba manual, especialmente foco, regiones live y móvil.
- **Presupuesto/PII:** cualquier conexión futura cambia superficie técnica, privacidad y seguridad; queda bloqueada sin autorización independiente.
- **Vercel/CI:** dependencias de plataforma, cuenta, dominio y builds externos se revisan; Fase 3 no los conecta ni despliega automáticamente.
- **Objetivos de Lighthouse:** objetivos exigentes y no garantizables por stack; el contenido, fuentes e imágenes pueden alterar scores.

## 4. Decisiones que no se toman en esta fase

No se declara empresa real, se elige dominio, se aprueba imagen concreta, se contrata proveedor, se crea cuenta, se publica contenido externo, se envía presupuesto, se elige base de datos/CMS, ni se autorizan merge/tag/deploy.

## 5. Fuentes técnicas consultadas (2026-12-05)

- [Astro 7.4 release notes](https://astro.build/blog/astro-740/), [Astro install requirements](https://docs.astro.build/en/install-and-setup/).
- [Node release status](https://nodejs.org/en/about/previous-releases), [Node 26 support in Vercel](https://vercel.com/changelog/node-js-26-lts-is-now-generally-available-on-vercel).
- [TypeScript 7 announcement/API transition](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/), [typescript-eslint supported versions](https://typescript-eslint.io/users/dependency-versions/).
- [Astro i18n routing](https://docs.astro.build/en/guides/internationalization/), [Content Collections](https://docs.astro.build/en/guides/content-collections/).
- [Tailwind Astro integration](https://tailwindcss.com/docs/installation/framework-guides/astro), [Tailwind browser compatibility](https://tailwindcss.com/docs/compatibility).
- [React versions](https://react.dev/versions), [Zod npm package](https://www.npmjs.com/package/zod), [Vitest npm package](https://www.npmjs.com/package/vitest), [Playwright Test npm package](https://www.npmjs.com/package/@playwright/test).
- [ESLint npm package](https://www.npmjs.com/package/eslint), [typescript-eslint npm package](https://www.npmjs.com/package/typescript-eslint), [Prettier install docs](https://prettier.io/docs/install/).
- [Space Grotesk OFL](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/OFL.txt), [Inter license](https://github.com/rsms/inter/blob/master/LICENSE.txt).
