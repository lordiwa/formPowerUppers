---
name: deploy
description: >
  Deploy del check-in Budokan 2026 a Firebase Hosting. Usa esta skill cuando el
  usuario diga "deploy", "deployar", "subir cambios", "publicar", o invoque
  /deploy. Hace: vue-tsc + vite build + firebase deploy hosting (y firestore
  rules si cambiaron). Si las rules cambiaron, pregunta al usuario antes de
  desplegarlas.
---

# Deploy — Budokan 2026

## Cuándo usarme

- Usuario dice "deploy", "deployar", "subir cambios", "publicar a prod",
  "actualizar el sitio", o invoca `/deploy`.
- NO uses esta skill si el usuario solo está construyendo localmente sin
  intención de publicar — para eso es `npm run dev`.

## Contexto fijo del proyecto

- **Project ID:** `altamontana-20ced` (display name "budokan2026" — pero el ID
  no se puede cambiar. Ver memory `project-budokan-onboarding`.)
- **Hosting URL:** https://altamontana-20ced.web.app
- **Admin email:** `srparca@gmail.com` (único). Sincronizado entre
  `.env.local` (`VITE_ADMIN_EMAILS`) y `firestore.rules` (`isAdmin()`).
- **Plan Firebase:** Spark (gratuito). No sugerir features que requieran Blaze
  (Cloud Functions, Trigger Email, schedulers).

## Pasos (en este orden)

1. **Pre-check rápido** (en paralelo):
   - Verificar que existe `.env.local` con `VITE_FIREBASE_API_KEY` no vacío.
     Si no existe → abortar y pedir al usuario que lo restaure desde su
     password manager o `firebase apps:sdkconfig`.
   - Verificar que `package.json` y `firebase.json` están sin modificar
     respecto al último commit (si hay git). Si hay cambios en `firebase.json`
     o `firestore.rules`, avisarlo al usuario.

2. **Detectar qué desplegar:**
   - Hosting siempre.
   - Firestore rules **solo si** `firestore.rules` cambió desde el último
     deploy. Para detectarlo, pregúntale al usuario "¿tocaste las rules?"
     o usa `git diff HEAD firestore.rules` si hay git.
   - Si las rules cambiaron, advertir al usuario y pedir confirmación
     explícita antes de desplegarlas (acción server-side con blast radius).

3. **Build:**
   ```
   npm run build
   ```
   Si falla por error de typescript (`vue-tsc --noEmit`), no avanzar — mostrar
   el error al usuario y esperar fix.

4. **Deploy:**
   - Solo hosting:
     ```
     npx firebase deploy --only hosting --project altamontana-20ced
     ```
   - Con rules (si aplica):
     ```
     npx firebase deploy --only hosting,firestore:rules --project altamontana-20ced
     ```

5. **Verificación post-deploy:**
   - Mostrar el `Hosting URL` que devuelve el CLI.
   - Recordar al usuario probar en **incógnito** (cache del browser engaña
     mucho post-deploy).

## Reglas que NO se deben romper

- **NO** cambiar el Project ID. Es permanente. El usuario está al límite del
  plan Spark y no puede crear proyectos nuevos.
- **NO** desplegar si falta `.env.local` con keys reales — el build sí
  compila pero la app pública no funciona.
- **NO** deshabilitar el typecheck del build (`vue-tsc --noEmit`). Si hay
  errores TS, hay que arreglarlos antes de subir.
- **NO** correr `firebase deploy` sin `--project altamontana-20ced` explícito
  — protege contra desplegar al proyecto equivocado si el `.firebaserc` está
  raro.
- **NO** desplegar Firestore rules sin confirmar con el usuario primero.

## Errores comunes y cómo manejarlos

| Error | Causa | Fix |
|---|---|---|
| `auth/unauthorized-domain` en prod | dominio nuevo no autorizado en Auth | Console Firebase → Auth → Settings → Authorized domains → agregar `altamontana-20ced.web.app` |
| Sitio sigue mostrando versión vieja | cache del browser | Probar en incógnito o `Ctrl+F5`. Si persiste, esperar 60s (CDN). |
| `Missing or insufficient permissions` al leer | rules desactualizadas | `firebase deploy --only firestore:rules` y reintentar |
| Build OK pero deploy vacío | `firebase.json` con `public` apuntando a `public/` en vez de `dist/` | Revisar `firebase.json` → debe decir `"public": "dist"` |
| `Invalid project id` en cualquier comando | `.firebaserc` con placeholder o vacío | Restaurar a `{"projects":{"default":"altamontana-20ced"}}` |

## Salida esperada

Cuando termines, responde al usuario en una sola línea:

```
Deploy listo → https://altamontana-20ced.web.app
```

Si hubo cambios en rules, agregar segunda línea:

```
Rules redesplegadas (servidor).
```
