# Backlog — Poweruppers Budokan 2026

> Fuente de verdad del estado del proyecto mientras no haya MCP de GSD.
> Formato: ver `CLAUDE.md` §7.1 (planner).

## Hecho

- [x] **BUD-000 · Port HTML prototipo → Vue 3 + Vite + TS** (fases 1-4 visuales) — *2026-05-15*
- [x] **BUD-001 · Crear/reusar proyecto Firebase + .env.local** — *2026-05-15* (Project ID: `altamontana-20ced`)
- [x] **BUD-002 · Wire CheckInView → Firestore** — *2026-05-15* (rules desplegadas, submit verificado)
- [x] **BUD-003 · Admin + Login + onSnapshot + CSV** — *2026-05-15*
- [x] **BUD-004 · Deploy a altamontana-20ced.web.app** — *2026-05-15* (skill `/deploy` creada)

## En progreso

_(ninguno)_

## Pendiente — P0 (bloquea evento)

```
ID: BUD-001
Título: Crear proyecto Firebase + configurar .env.local
Tipo: chore
Prioridad: P0
Estimado: S
Criterios de aceptación:
  - [ ] Proyecto creado en console.firebase.google.com (plan Spark)
  - [ ] .firebaserc apuntando al Project ID
  - [ ] .env.local con todas las VITE_FIREBASE_* + VITE_CHECKIN_URL=https://budokan2026.web.app
  - [ ] `firebase apps:sdkconfig` corre sin errores
```

```
ID: BUD-002
Título: Wire CheckInView → Firestore (collection participants)
Tipo: feature
Prioridad: P0
Estimado: S
Criterios de aceptación:
  - [ ] src/lib/firebase.ts inicializa Firestore + Auth + GoogleAuthProvider
  - [ ] useParticipant.submit() reemplaza el console.log por addDoc
  - [ ] firestore.rules: create público solo si consent==true && eventId=="budokan-2026"; read solo auth
  - [ ] Test manual: submit del form crea documento visible en consola Firebase
```

```
ID: BUD-003
Título: AdminView con login Google + lista tiempo real
Tipo: feature
Prioridad: P0
Estimado: M
Criterios de aceptación:
  - [ ] /login con Google Sign-In
  - [ ] navigation guard en /admin redirige a /login si no auth o email fuera de VITE_ADMIN_EMAILS
  - [ ] useParticipants() con onSnapshot ordenado por submittedAt desc
  - [ ] búsqueda filtra por nombre + gamertag + ID
  - [ ] export CSV con todos los campos del Participant
```

```
ID: BUD-004
Título: Deploy inicial a Firebase Hosting (budokan2026.web.app)
Tipo: chore
Prioridad: P0
Estimado: S
Criterios de aceptación:
  - [ ] firebase.json con hosting + rewrites SPA → /index.html
  - [ ] firebase deploy --only hosting,firestore:rules
  - [ ] El QR del poster apunta a la URL pública y abre el formulario
```

## Pendiente — P1 (importante)

- **BUD-005** · Test del formulario en Safari iOS y Chrome mobile 375px [S]
- **BUD-006** · Configurar Trigger Email extension para confirmación al asistente [M]
- **BUD-007** · Texto LOPDP definitivo (revisar con legal) [XS]

## Pendiente — P2 (nice-to-have)

- ~~**BUD-008** · Logo oficial Poweruppers (hoy es placeholder ⚡)~~ — *2026-05-16* (recreado como SVG inline, aproximación. Si se quiere pixel-perfect, exportar SVG desde el archivo fuente original y reemplazar el path en `src/components/Logo.vue`)
- **BUD-009** · Scanner QR para staff que valida IDs en tarima [L]
- **BUD-010** · Foto/avatar del participante [M]

## Decisiones tomadas (no volver a discutir)

- Selección de juegos: **multi**.
- Menores: **registrar a todos**, staff revisa en stand.
- URL pública: **budokan2026.web.app**.
- Admin: **solo srparca@gmail.com** por ahora.
- HTMLs prototipo: quedan intactos como **referencia visual viva**.
