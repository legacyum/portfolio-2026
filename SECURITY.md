# Política de seguridad

## Reportar una vulnerabilidad

**No abras un issue público para vulnerabilidades.**

Repórtalas por aquí:

1. **Private Vulnerability Reporting (recomendado)**
   - https://github.com/legacyum/portfolio-2026/security/advisories/new
   - Incluye descripción, pasos para reproducir, impacto y fix sugerido si tienes.

## Tiempos de respuesta

- Acuse de recibo en 48h.
- Respuesta detallada en 7 días.
- Te mantenemos al tanto y te acreditamos salvo que prefieras anonimato.

## Versiones soportadas

| Versión | Soporte |
| ------- | ------- |
| latest  | ✅ Sí   |
| older   | ❌ No   |

## Funciones activas

- ✅ Branch Protection en `main`
- ✅ Private Vulnerability Reporting
- ✅ Secret Scanning con Push Protection
- ✅ Dependabot Alerts + Security Updates
- ✅ Code Scanning (CodeQL)

## Formulario de contacto (Supabase + Cloudflare Turnstile)

- El formulario público envía los mensajes a la Edge Function `submit-contact` del proyecto Supabase `portfolio-contact`, nunca directamente a PostgREST desde el navegador.
- Cada envío exige un token válido de **Cloudflare Turnstile** (`sitekey` público en el cliente; `TURNSTILE_SECRET_KEY` guardado solo como secreto en Supabase Edge Functions) verificado server-side contra `challenges.cloudflare.com/turnstile/v0/siteverify` con validación de `hostname` y límite de ráfaga por IP.
- La clave expuesta en el cliente es únicamente la **publishable key** (`apikey`) y el **Site Key** público de Turnstile; nunca se usa `service_role`, `sb_secret` ni `TURNSTILE_SECRET_KEY` en el navegador.
- En la tabla `contact_messages`, RLS bloquea accesos públicos directos (`anon`/`authenticated` sin `INSERT` ni `SELECT`); únicamente la Edge Function inserta en servidor tras validar Turnstile, honeypot y restricciones de longitud/formato.
- Los orígenes `https://vrwcaeujnxdiseczbqvu.supabase.co` y `https://challenges.cloudflare.com` deben mantenerse sincronizados en el CSP de `vercel.json`, `src/_headers` y el meta de `src/index.html`.
- Si se rota el proyecto Supabase o el widget de Turnstile, hay que actualizar `CONTACT_ENDPOINT`/`CONTACT_PUBLIC_KEY`/`TURNSTILE_SITE_KEY` en `src/script.js` y `data-sitekey` en `src/index.html`, regenerar `dist/` y mantener sincronizadas las tres superficies del CSP.

## Buenas prácticas al contribuir

- No commitear secretos (keys, tokens, passwords).
- Mantener dependencias al día.
- Revisar alertas de Dependabot y CodeQL.
