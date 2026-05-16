# CLAUDE.md — Poweruppers Budokan 2026 · Check-in System

> Este archivo es el brief de arranque para Claude Code.
> Léelo completo antes de escribir cualquier línea de código.

---

## 1. Contexto del proyecto

**Evento:** Budokan Quito 2026 (convención gaming / anime / geek), 16–17 mayo.
**Marca activadora:** Poweruppers (antes Gamechangers).
**Comunidad target:** Blizzholic — fans de juegos Blizzard.
**Objetivo:** Sistema de check-in express. Un asistente escanea un QR físico en el stand, completa un formulario en <30 segundos, recibe un ID de participante (`PWR-XXXXXXXX`) y se suma a las misiones del día.

### Flujo de usuario

```
[Poster QR impreso]  →  [Formulario móvil]  →  [Pantalla de gracias + ID + misión activa]
   /poster                    /                         /gracias
```

### Vistas

| Ruta | Vista | Descripción |
|---|---|---|
| `/` | CheckIn | Formulario: nombre, gamertag, fecha nacimiento, chips de juegos Blizzard, consentimiento LOPDP |
| `/gracias` | ThankYou | ID pill `PWR-XXXXXXXX`, misión activa, botón "Registrar otra persona" |
| `/poster` | QrPoster | Poster imprimible con QR + controles de configuración (ocultos al imprimir) |
| `/admin` | Admin | Lista en tiempo real de participantes, stats, búsqueda, exportar CSV. Requiere login Google |
| `/login` | Login | Google Sign-In. Solo emails en `VITE_ADMIN_EMAILS` pueden entrar |

---

## 2. Stack técnico

| Capa | Tecnología |
|---|---|
| Framework | Vue 3 (Composition API, `<script setup>`, TypeScript) |
| Build | Vite |
| Router | Vue Router 4 |
| Validación | Zod + VeeValidate 4 |
| Estilos | CSS variables nativas (`src/assets/tokens.css`) — **no Tailwind** |
| Fuentes | `@fontsource/space-grotesk` + `@fontsource/space-mono` (self-hosted) |
| DB + Auth | Firebase (Firestore + Google Auth) — plan Spark (gratuito) |
| QR | librería `qrcode` (npm) |
| Hosting | Firebase Hosting (`*.web.app`) |

### Variables de entorno (`.env.local`, no commitear)

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_CHECKIN_URL=http://localhost:5173   # URL pública del formulario (para el QR)
VITE_ADMIN_EMAILS=admin@poweruppers.com  # Separados por coma
```

---

## 3. Modelo de datos

```typescript
// src/lib/schema.ts
type Participant = {
  participantId: string;       // "PWR-A3K9X2B1" — generado en cliente con crypto.randomUUID()
  fullName:      string;       // min 3 chars
  gamertag:      string;       // max 24 chars
  birthDate:     string;       // ISO yyyy-mm-dd
  isAdult:       boolean;      // calculado del birthDate — no bloquea el registro
  games:         string[];     // multi-select: ["World of Warcraft", "Overwatch", …]
  consent:       true;         // literal true — LOPDP obligatorio
  eventId:       "budokan-2026";
  submittedAt:   string;       // ISO datetime
}
```

Colección Firestore: `participants/{autoId}`.
Juegos disponibles: `World of Warcraft`, `Overwatch`, `Diablo`, `Hearthstone`, `StarCraft`, `Heroes of the Storm`, `Warcraft`.

---

## 4. Estructura de archivos

```
budokan-checkin/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/tokens.css          ← design tokens (CSS variables)
│   ├── components/
│   │   ├── BrandBar.vue
│   │   ├── TextField.vue
│   │   ├── BirthDateField.vue     ← auto-format DD/MM/AAAA mientras se tipea
│   │   ├── ChipSelector.vue       ← chips de juegos Blizzard
│   │   ├── ConsentField.vue       ← checkbox LOPDP custom
│   │   └── QrFrame.vue            ← QR con halo amarillo + corner brackets
│   ├── composables/
│   │   ├── useParticipant.ts      ← submit a Firestore + generar PWR-ID
│   │   ├── useParticipants.ts     ← onSnapshot para el admin (tiempo real)
│   │   └── useAuth.ts             ← Google login, isAdmin, logout
│   ├── lib/
│   │   ├── firebase.ts            ← initializeApp, db, auth, googleProvider
│   │   └── schema.ts              ← Zod schemas + tipos + constantes
│   ├── router/index.ts            ← rutas + navigation guard /admin
│   ├── views/
│   │   ├── CheckInView.vue
│   │   ├── ThankYouView.vue
│   │   ├── QrPosterView.vue
│   │   ├── AdminView.vue
│   │   └── LoginView.vue
│   ├── App.vue
│   └── main.ts
├── firebase.json                  ← hosting + firestore config
├── firestore.rules                ← create público, read solo auth
├── firestore.indexes.json
├── .env.example
├── .firebaserc                    ← reemplazar TU-PROYECTO-FIREBASE-ID
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 5. Design system

### Tokens CSS

```css
--bg:          #0a0a0a;   /* fondo página */
--surface:     #131313;   /* cards */
--surface-2:   #1a1a1a;   /* inputs, chips */
--border:      #262626;
--border-2:    #333333;
--text:        #fafafa;
--text-muted:  #a1a1aa;
--text-dim:    #71717a;
--yellow:      #efc11e;   /* acento Poweruppers */
--yellow-dim:  #b8930e;
--danger:      #f87171;
--success:     #84cc16;
```

### Reglas de uso del amarillo

El amarillo **nunca supera el 10% del área visible**. Se usa en: stripe superior de cards (4–6 px), botón submit, chips seleccionados, focus rings, ID pill, eyebrows. **No** en: fondos de inputs, texto largo, bordes generales.

### Tipografía

| Rol | Familia |
|---|---|
| Display + body | Space Grotesk 400/500/600/700 |
| Eyebrows, labels, IDs, código | Space Mono 400/700 |

### Patrones visuales

- Cards con `border-radius: 0` — estética angular sin rounding.
- Stripe amarilla `4px` en la parte superior izquierda de cada card (`::before`).
- Inputs: `height: 48px`, focus con `box-shadow: 0 0 0 3px rgba(239,193,30,0.18)`.
- Botón submit: `height: 54px`, fondo `--yellow`, texto `#000`, glow en hover.
- Grid texture en el fondo: `radial-gradient` ámbar + líneas `rgba(255,255,255,0.012)`.

---

## 6. Onboarding — preguntas de arranque

**Antes de hacer cualquier cosa**, haz estas preguntas al usuario en un solo bloque. Son decisiones que afectan la generación del código:

```
Antes de arrancar necesito confirmar algunos puntos:

1. ¿Ya tienes un proyecto Firebase creado?
   - Sí → comparte el Project ID para configurar .firebaserc y .env.local
   - No → te guío a crearlo en console.firebase.google.com

2. ¿Cuál es la URL final donde vivirá el formulario?
   (ej. https://budokan2026.web.app — se graba en el QR impreso)

3. ¿Qué emails tienen acceso al panel /admin?
   (pueden ser varios separados por coma)

4. ¿La selección de juego es única o múltiple?
   (el prototipo usa multi — confirma para setear GAME_SELECTION_MODE)

5. ¿Registramos menores de edad sin restricción, o hay algún bloqueo?
   (hoy el formulario calcula isAdult pero no bloquea)

6. ¿Hay integración con el MCP de GSD/GTD para tracking de tareas del proyecto?
   (ver sección 9 de este archivo)
```

No avances hasta tener respuesta a todas.

---

## 7. Agentes y sus skills

Al arrancar el proyecto, crea cuatro agentes con sus skills respectivas. Cada agente tiene un rol claro y **no se pisa** con los otros.

---

### 7.1 Agente: `planner`

**Rol:** Dueño del backlog y del roadmap. Traduce requisitos de negocio en tareas accionables. Crea y mantiene el estado del proyecto en GSD/GTD (ver sección 9).

**Cuándo invocarlo:** Al inicio de cada sesión, cuando hay nuevas features, cuando hay que priorizar, cuando el dev o QA encuentran algo fuera de scope.

**Skill — `planner/SKILL.md`:**

```markdown
---
name: planner
description: >
  Gestión de backlog y roadmap del proyecto Budokan 2026.
  Usa esta skill al inicio de cada sesión para revisar el estado,
  cuando haya nuevas features que priorizar, o cuando dev/QA 
  reporten algo fuera de scope. Traduce decisiones de negocio 
  en tareas concretas con criterios de aceptación.
---

# Planner — Budokan 2026

## Responsabilidades
- Mantener el backlog ordenado por impacto/esfuerzo.
- Escribir criterios de aceptación para cada tarea antes de que dev la toque.
- Sincronizar el estado con GSD (ver sección MCP en CLAUDE.md).
- Generar el daily standup summary al inicio de cada sesión.

## Formato de tarea

\`\`\`
ID: BUD-###
Título: [verbo + objeto]
Tipo: feature | bug | chore | spike
Prioridad: P0 (bloquea evento) | P1 (importante) | P2 (nice-to-have)
Estimado: XS / S / M / L
Criterios de aceptación:
  - [ ] ...
  - [ ] ...
Notas técnicas: (opcional)
\`\`\`

## Checklist de inicio de sesión
1. Revisar GSD: ¿qué está en progreso? ¿qué está bloqueado?
2. Confirmar prioridad con el usuario.
3. Asignar tarea al agente correcto (dev, QA, researcher).
4. Registrar en GSD antes de cerrar la sesión.

## Épicas actuales

| Épica | Estado |
|---|---|
| E1 · Formulario check-in | En progreso |
| E2 · Admin panel | En progreso |
| E3 · QR poster imprimible | Completo (prototipo) |
| E4 · Email de confirmación | Pendiente |
| E5 · Integración GSD | Pendiente |
| E6 · Scanner QR staff | Backlog |
```

---

### 7.2 Agente: `dev`

**Rol:** Implementación. Escribe, modifica y refactoriza código Vue 3 + Firebase siguiendo el design system y la arquitectura del proyecto.

**Cuándo invocarlo:** Cuando hay una tarea con criterios de aceptación claros listos del planner.

**Skill — `dev/SKILL.md`:**

```markdown
---
name: dev
description: >
  Implementación de código para el proyecto Budokan 2026 (Vue 3 + Firebase).
  Usa esta skill para escribir o modificar componentes Vue, composables,
  rutas, reglas de Firestore, o cualquier archivo del proyecto.
  Requiere criterios de aceptación del planner antes de arrancar.
---

# Dev — Budokan 2026

## Reglas de implementación

### Vue 3
- Siempre `<script setup lang="ts">` — nunca Options API.
- Props y emits tipados con genéricos (`defineProps<{}>()`, `defineEmits<{}>()`).
- Lógica reutilizable va en composables en `src/composables/`.
- Un componente = un archivo. Sin lógica de negocio en templates.

### Estilos
- CSS scoped en cada componente.
- **Solo usar tokens de `src/assets/tokens.css`** — sin colores hardcodeados.
- `border-radius: 0` en todos los elementos (excepto el dot de status).
- El amarillo nunca supera el 10% del área visible.
- Mobile-first: inputs `height: 48px` (>44px touch target).

### Firebase
- Inicialización solo en `src/lib/firebase.ts`.
- Lógica de Firestore solo en composables (`useParticipant.ts`, `useParticipants.ts`).
- El ID del participante (`PWR-`) se genera en cliente con `crypto.randomUUID()`.
- Nunca exponer `auth.currentUser` directamente en views — usar `useAuth()`.

### TypeScript
- Zod schema es la fuente de verdad del tipo `Participant`.
- No usar `any`. Si algo es desconocido, usar `unknown` + type guard.
- Errores de Firestore siempre catcheados y seteados en `error.value`.

## Checklist antes de hacer PR
- [ ] No hay colores hardcodeados fuera de tokens.css
- [ ] No hay lógica de negocio en el template
- [ ] El componente funciona en mobile (viewport 375px)
- [ ] Los errores de red tienen feedback visible al usuario
- [ ] TypeScript sin errores (`vue-tsc --noEmit`)
```

---

### 7.3 Agente: `qa`

**Rol:** Calidad. Define y ejecuta casos de prueba. Reporta bugs con reproducción exacta. Valida que los criterios de aceptación del planner estén cumplidos.

**Cuándo invocarlo:** Cuando dev marca una tarea como lista, antes de cualquier deploy.

**Skill — `qa/SKILL.md`:**

```markdown
---
name: qa
description: >
  Testing y validación de calidad para el proyecto Budokan 2026.
  Usa esta skill cuando dev termine una tarea, antes de hacer deploy,
  o cuando el usuario reporte un comportamiento inesperado.
  Genera casos de prueba, reporta bugs en formato estándar,
  y valida criterios de aceptación.
---

# QA — Budokan 2026

## Áreas críticas a testear

### Formulario check-in (`/`)
- Validación inline por campo (nombre <3 chars, gamertag vacío, fecha inválida, sin juego, sin consent)
- Auto-format de fecha: al tipear `01011990` debe quedar `01/01/1990`
- Chips: toggle correcto en modo multi, exclusividad en modo single
- Submit sin errores → redirige a `/gracias` con state correcto
- Submit con Firestore offline → mensaje de error visible
- Checkbox LOPDP sin marcar → no envía

### Admin (`/admin`)
- Acceso con email no autorizado → redirige a `/login`
- Acceso con email autorizado → lista en tiempo real
- Búsqueda filtra por nombre, gamertag e ID simultáneamente
- Exportar CSV genera archivo con todos los campos
- Stats se actualizan cuando llega un nuevo registro (tiempo real)

### QR Poster (`/poster`)
- QR cambia cuando se edita la URL en el input
- `@media print` oculta los controles
- El botón "Imprimir QR" llama a `window.print()`

### Seguridad
- Intentar escribir en Firestore sin `consent: true` → regla rechaza
- Intentar leer `participants` sin auth → regla rechaza
- Intentar hacer update/delete → regla rechaza

## Formato de bug report

\`\`\`
ID: BUG-###
Severidad: Critical | High | Medium | Low
Vista: CheckIn | ThankYou | Admin | Poster | Login
Pasos para reproducir:
  1. ...
  2. ...
Resultado actual: ...
Resultado esperado: ...
Dispositivo/Browser: ...
Notas: ...
\`\`\`

## Checklist de pre-deploy
- [ ] Formulario completo en Chrome mobile (375px)
- [ ] Formulario completo en Safari iOS
- [ ] Admin funciona en desktop (1280px)
- [ ] Login con Google funciona
- [ ] Reglas de Firestore aplicadas (`firebase deploy --only firestore:rules`)
- [ ] Variables de entorno de producción seteadas
```

---

### 7.4 Agente: `researcher`

**Rol:** Investigación técnica. Responde spikes, busca librerías, evalúa opciones, y deja documentación de decisiones (ADRs) para que dev y planner no tengan que investigar desde cero.

**Cuándo invocarlo:** Cuando hay una pregunta técnica sin respuesta clara, cuando hay que evaluar una librería, o cuando dev está bloqueado por algo desconocido.

**Skill — `researcher/SKILL.md`:**

```markdown
---
name: researcher
description: >
  Investigación técnica para el proyecto Budokan 2026.
  Usa esta skill para resolver spikes técnicos, evaluar librerías,
  buscar documentación de Firebase/Vue/Zod, o documentar decisiones
  de arquitectura (ADRs). No escribe código de producción — entrega
  conclusiones y recomendaciones para que dev implemente.
---

# Researcher — Budokan 2026

## Tipos de investigación

### Spike técnico
Pregunta acotada con tiempo límite. Formato de entrega:

\`\`\`
Spike: [pregunta]
Contexto: [por qué importa]
Tiempo invertido: [X min]
Conclusión: [respuesta directa]
Opciones evaluadas:
  - Opción A: pros / contras
  - Opción B: pros / contras
Recomendación: [opción + razón]
Próximo paso para dev: [acción concreta]
\`\`\`

### ADR (Architecture Decision Record)
Para decisiones que afectan el proyecto a largo plazo.

\`\`\`
ADR-###: [título]
Estado: Propuesto | Aceptado | Deprecado
Contexto: ...
Decisión: ...
Consecuencias: ...
\`\`\`

## Temas recurrentes del proyecto

- Firebase Spark vs Blaze (límites, cuándo escalar)
- Vue Router navigation guards (auth flow)
- Firestore security rules (sintaxis, testing)
- `@fontsource` self-hosting vs Google Fonts CDN
- VeeValidate 4 + Zod integration patterns
- Email con Firebase Extensions (Trigger Email) — configuración SMTP

## Regla de entrega

El researcher **no mergea código**. Entrega un resumen en Markdown
y lo pasa al planner para que lo convierta en tarea para dev.
```

---

## 8. Comandos de desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo local
npm run dev

# Typecheck
npx vue-tsc --noEmit

# Build de producción
npm run build

# Preview del build
npm run preview

# Deploy a Firebase Hosting
npm run deploy

# Solo reglas de Firestore
firebase deploy --only firestore:rules

# Solo hosting
firebase deploy --only hosting

# Login a Firebase CLI (primera vez)
npx firebase login

# Inicializar proyecto Firebase (si no existe .firebaserc)
npx firebase init
```

---

## 9. Integración con GSD (MCP)

> **Estado:** Pendiente de verificar disponibilidad del MCP en la sesión actual.

Al arrancar, Claude debe verificar si el MCP de GSD está disponible:

```
1. Listar los MCP conectados en esta sesión.
2. Si GSD/GTD MCP está disponible:
   - Crear un proyecto "Budokan 2026" si no existe.
   - Importar las épicas de la sección 7.1 como tareas padre.
   - Usar GSD como fuente de verdad del estado del backlog.
   - El agente planner sincroniza con GSD al inicio y cierre de cada sesión.
3. Si GSD MCP NO está disponible:
   - Mantener el backlog en un archivo local `BACKLOG.md` en la raíz.
   - Formato idéntico al de las tareas del planner (sección 7.1).
   - El planner crea y actualiza `BACKLOG.md` manualmente.
```

### Tareas iniciales para GSD (o BACKLOG.md)

```
BUD-001 · Configurar proyecto Firebase + variables de entorno [P0 · S]
BUD-002 · Verificar que el formulario guarda en Firestore [P0 · S]
BUD-003 · Verificar login Google en /admin [P0 · S]
BUD-004 · Deploy inicial a Firebase Hosting [P0 · S]
BUD-005 · Test del formulario en Safari iOS [P1 · S]
BUD-006 · Configurar Trigger Email extension (confirmación por email) [P1 · M]
BUD-007 · Agregar logo oficial Poweruppers (hoy es placeholder ⚡) [P2 · XS]
BUD-008 · Texto legal LOPDP definitivo (revisar con legal) [P1 · XS]
BUD-009 · Confirmar URL pública y actualizar QR [P0 · XS]
BUD-010 · Scanner QR para validación de IDs por staff [P2 · L]
```

---

## 10. Decisiones pendientes del README original

Estas preguntas estaban abiertas en el prototipo. El planner debe resolverlas con el usuario en el onboarding:

- [ ] ¿Selección de juego única o múltiple? *(hoy: multi)*
- [ ] ¿Política para menores? *(hoy: registra a todos, staff revisa)*
- [ ] ¿Logo oficial Poweruppers? *(hoy: ⚡ placeholder)*
- [ ] ¿Foto/avatar del participante?
- [ ] ¿Email/SMS de confirmación?
- [ ] ¿Scanner QR para validación por staff en tarima?
- [ ] ¿Lista oficial de misiones futuras? *(hoy solo Murloc Training Camp)*
- [ ] Texto legal LOPDP definitivo.

---

## 11. Qué NO hacer

- No usar Tailwind — el design system está en tokens CSS.
- No usar `border-radius` salvo en el dot de status y el check de éxito.
- No hardcodear colores fuera de `tokens.css`.
- No generar el `participantId` en Firestore (plan Spark, sin Cloud Functions).
- No usar Options API en componentes Vue.
- No poner lógica de Firestore en las views — todo va en composables.
- No commitear `.env.local`.
- No amarillo en más del 10% del área visible.
