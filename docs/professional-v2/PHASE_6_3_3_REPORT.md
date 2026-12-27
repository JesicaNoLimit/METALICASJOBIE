# Fase 6.3.3 — Remediación controlada de dependencias

**Fecha:** 27 de diciembre de 2026<br>
**Rama:** `develop/v2-professional-edition`<br>
**HEAD:** `75b1e5e52af71b53da65a3b8dff82d0270fd963b`

## Decisión y alcance

Se aplicó el override temporal autorizado, acotado a la cadena `astro > svgo`:

```json
"overrides": {
  "astro": {
    "svgo": {
      "css-select": "7.0.0",
      "css-what": "8.1.0"
    }
  }
}
```

`domutils@4.1.2` se resuelve transitivamente mediante css-select 7; no se añadió un override independiente. Astro `7.4.14`, `@astrojs/react` `7.1.9` y SVGO `4.1.0` permanecen sin cambio. No se usó `npm audit fix --force`, ni se tocaron la aplicación académica, `main` o el tag académico.

Antes de aplicarlo se respaldaron `package.json` y `package-lock.json` fuera del repositorio en `%TEMP%\METALICASJOBIE-phase-6-3-3-package-backup-20261227\`. La reinstalación `npm ci` quedó basada en el lockfile regenerado. El diff de dependencias cambia solo el override y la resolución transitiva asociada (css-select, css-what, domutils y paquetes requeridos por esa cadena); no actualiza dependencias directas ajenas.

## Compatibilidad upstream consultada

La comprobación del 27-12-2026 confirma que el manifiesto publicado de SVGO sigue en `4.1.0` y declara `css-select ^6.0.0` y `css-what ^7.0.0`. La propuesta oficial upstream para actualizarlos a css-select 7 y css-what 8.1 aparece todavía como pull request abierta, no como release publicada. Por tanto, el override coincide con la propuesta, pero no cuenta aún con compatibilidad oficial liberada. Fuentes: [manifiesto upstream de SVGO](https://github.com/svg/svgo/blob/main/package.json), [releases de SVGO](https://github.com/svg/svgo/releases) y [PR upstream #2357](https://github.com/svg/svgo/pull/2357).

## Validación efectuada

| Comprobación                                                              | Resultado observado                                                                                                                                                                                |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm ci`                                                                  | Aprobado; instalación limpia desde lockfile                                                                                                                                                        |
| `npm audit`                                                               | 0 vulnerabilidades informadas                                                                                                                                                                      |
| `npm audit --audit-level=high`                                            | Aprobado; 0 vulnerabilidades informadas                                                                                                                                                            |
| `npm ls astro @astrojs/react svgo css-select css-what domutils --depth=8` | Árbol esperado; css-select y css-what marcados `overridden`; domutils 4.1.2 transitivo                                                                                                             |
| Astro Check                                                               | Aprobado: 115 archivos, sin errores, warnings ni hints                                                                                                                                             |
| ESLint                                                                    | Aprobado                                                                                                                                                                                           |
| Prettier (`npm run format:check`)                                         | No aprobado: solo `docs/professional-v2/DEVELOPMENT_SETUP.md`, archivo que ya tenía cambios pendientes antes de esta fase; se evitó formatearlo fuera de alcance                                   |
| Vitest                                                                    | 43/43 aprobadas                                                                                                                                                                                    |
| Build estático                                                            | Aprobado: 52 páginas                                                                                                                                                                               |
| Playwright Chromium                                                       | 47/47 aprobadas                                                                                                                                                                                    |
| Playwright Firefox                                                        | No evaluable como pase: los 47 casos fallan al crear página/contexto con `Target crashed`; no hubo aserciones funcionales que pasaran. La misma limitación se había reproducido antes del override |
| Playwright WebKit                                                         | 47/47 aprobadas                                                                                                                                                                                    |
| axe                                                                       | 214/214 aprobadas                                                                                                                                                                                  |
| Artefacto de build                                                        | 229 archivos, 52 HTML. No se encontraron PNG, source maps, evidencia académica, informes o archivos `.env` en `dist`                                                                               |
| `git diff --check`                                                        | Aprobado; Git mostró solo avisos de conversión de fin de línea CRLF/LF                                                                                                                             |

El build procesó los recursos gráficos locales, incluidos SVG, y generó las 52 páginas. Las suites también ejercitan los temas, las rutas localizadas, el portfolio, las galerías y el configurador. Esto valida el estado de recursos actuales, no la entrada de SVG arbitrarios futuros. El resultado Firefox se mantiene pendiente, no se contabiliza como aprobado. Las limitaciones de Prettier y Firefox no se atribuyen al override porque afectan a un archivo preexistente y a la inicialización del navegador, respectivamente; tampoco quedan resueltas por esta fase.

## Riesgos y mantenimiento

- El override usa versiones fuera de los rangos que declara SVGO 4.1.0. El test del proyecto acredita compatibilidad observada en esta aplicación, pero no garantía de upstream.
- Cero avisos de `npm audit` describe el árbol resuelto en esta fecha y no garantiza seguridad absoluta ni anticipa futuros advisories.
- CI remota no se ejecutó. El gate original `npm audit --audit-level=high` sí pasa localmente con este lockfile; no se modificó ni debilitó el workflow.
- Revisar versiones y avisos cada 30 días. Próxima fecha objetivo: **27 de enero de 2027**. Revisar antes ante avisos nuevos o releases de Astro/SVGO.

### Retirada futura

Cuando SVGO/Astro publiquen una cadena con rangos oficiales que admitan versiones corregidas:

1. Retirar únicamente el bloque temporal `overrides`.
2. Regenerar y revisar el lockfile con las versiones upstream compatibles.
3. Ejecutar `npm ci`, `npm audit`, `npm audit --audit-level=high` y `npm ls`.
4. Repetir Astro Check, ESLint, Prettier, Vitest, build, Playwright en Chromium/Firefox/WebKit y la suite axe.
5. Confirmar las 52 rutas, recursos SVG/imagen, privacidad del build y ausencia de regresiones antes de cerrar el override.

Si una versión compatible no pasa las validaciones, no conservarla por conveniencia: restaurar solo el cambio de dependencias de esa tentativa y registrar el bloqueo. No hacer actualizaciones masivas.

## Estado de Git

No se creó staging ni commit, y no hubo push, merge o despliegue. Se preservaron los cambios preexistentes de Fase 6.2 y 6.2.1; el informe y la actualización de referencias de dependencias se suman a ese árbol pendiente. `main` y el tag académico permanecen intactos. El preview local iniciado para estas validaciones fue detenido; no se detuvieron procesos ajenos.

## Veredicto

**B. REMEDIACIÓN PARCIAL — REQUIERE REVISIÓN.** El audit y las comprobaciones ejecutables de Chromium, WebKit, axe y build están verdes con la resolución temporal. No corresponde declarar A porque la compatibilidad upstream sigue sin publicación y la matriz Firefox no pudo completarse. El override permanece como mitigación temporal autorizada, con seguimiento y procedimiento de retirada documentados.
