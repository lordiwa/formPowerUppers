<script setup lang="ts">
import { computed, ref } from "vue";
import BrandBar from "@/components/BrandBar.vue";
import { useAuth } from "@/composables/useAuth";
import { useParticipants, type ParticipantRow } from "@/composables/useParticipants";

const { email, logout } = useAuth();
const { items, loading, error } = useParticipants();

const search = ref("");

const filtered = computed<ParticipantRow[]>(() => {
  const q = search.value.trim().toLowerCase();
  if (!q) return items.value;
  return items.value.filter((p) => {
    return (
      p.fullName.toLowerCase().includes(q) ||
      p.gamertag.toLowerCase().includes(q) ||
      p.participantId.toLowerCase().includes(q)
    );
  });
});

const stats = computed(() => {
  const total = items.value.length;
  const adults = items.value.filter((p) => p.isAdult).length;
  const games = new Map<string, number>();
  for (const p of items.value) {
    for (const g of p.games) games.set(g, (games.get(g) ?? 0) + 1);
  }
  const topGame = [...games.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
  return { total, adults, minors: total - adults, topGame };
});

function fmtDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString("es-EC", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function csvCell(value: string | number | boolean): string {
  const s = String(value ?? "");
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function exportCsv() {
  const headers = [
    "participantId",
    "fullName",
    "gamertag",
    "birthDate",
    "isAdult",
    "games",
    "eventId",
    "submittedAt",
  ];
  const rows = items.value.map((p) =>
    [
      p.participantId,
      p.fullName,
      p.gamertag,
      p.birthDate,
      p.isAdult,
      p.games.join("|"),
      p.eventId,
      p.submittedAt,
    ]
      .map(csvCell)
      .join(",")
  );
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const stamp = new Date().toISOString().slice(0, 10);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `budokan-2026-participants-${stamp}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
</script>

<template>
  <div class="page">
    <BrandBar />

    <div class="header-row">
      <div>
        <p class="eyebrow">// Panel staff</p>
        <h1 class="title">Participantes</h1>
      </div>
      <div class="user-chip">
        <span>{{ email }}</span>
        <button type="button" class="logout" @click="logout">Salir</button>
      </div>
    </div>

    <div class="stats">
      <div class="stat">
        <div class="stat-label">Total</div>
        <div class="stat-num">{{ stats.total }}</div>
      </div>
      <div class="stat">
        <div class="stat-label">Adultos</div>
        <div class="stat-num">{{ stats.adults }}</div>
      </div>
      <div class="stat">
        <div class="stat-label">Menores</div>
        <div class="stat-num">{{ stats.minors }}</div>
      </div>
      <div class="stat wide">
        <div class="stat-label">Juego top</div>
        <div class="stat-num small">{{ stats.topGame }}</div>
      </div>
    </div>

    <div class="toolbar">
      <input
        v-model="search"
        type="text"
        placeholder="Buscar por nombre, gamertag o ID..."
        class="search"
      />
      <button type="button" class="btn primary" @click="exportCsv" :disabled="items.length === 0">
        Exportar CSV
      </button>
    </div>

    <div v-if="loading" class="empty">Cargando participantes...</div>
    <div v-else-if="error" class="empty err">{{ error }}</div>
    <div v-else-if="filtered.length === 0" class="empty">
      {{ items.length === 0 ? "Aún no hay registros." : "Sin resultados para esa búsqueda." }}
    </div>

    <ul v-else class="list">
      <li v-for="p in filtered" :key="p._id" class="row">
        <div class="row-main">
          <div class="row-id">{{ p.participantId }}</div>
          <div class="row-name">{{ p.fullName }}</div>
          <div class="row-tag">@{{ p.gamertag }}</div>
        </div>
        <div class="row-meta">
          <span v-for="g in p.games" :key="g" class="game-pill">{{ g }}</span>
        </div>
        <div class="row-foot">
          <span class="age-tag" :class="{ adult: p.isAdult }">
            {{ p.isAdult ? "Adulto" : "Menor" }}
          </span>
          <span class="time">{{ fmtDate(p.submittedAt) }}</span>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 20px 60px;
}

.header-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}
.title {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.02em;
  margin: 0;
}
.user-chip {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-muted);
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 8px 12px;
}
.logout {
  background: transparent;
  border: 0;
  color: var(--yellow);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
}
.logout:hover { text-decoration: underline; }

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}
.stat {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 16px 18px;
  position: relative;
}
.stat::before {
  content: "";
  position: absolute;
  top: 0;
  left: 14px;
  width: 32px;
  height: 3px;
  background: var(--yellow);
}
.stat-label {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 8px;
}
.stat-num {
  font-size: 28px;
  font-weight: 700;
  font-family: var(--font-display);
  color: var(--text);
}
.stat-num.small { font-size: 16px; }

.toolbar {
  display: flex;
  gap: 10px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
.search {
  flex: 1;
  min-width: 240px;
  height: 44px;
  padding: 0 14px;
  font-size: 14px;
  font-family: var(--font-display);
  color: var(--text);
  background: var(--surface-2);
  border: 1px solid var(--border-2);
  border-radius: 0;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.search:focus {
  border-color: var(--yellow);
  box-shadow: 0 0 0 3px rgba(239, 193, 30, 0.18);
}
.btn {
  height: 44px;
  padding: 0 18px;
  font-size: 12px;
  font-weight: 700;
  font-family: var(--font-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border-radius: 0;
  border: 1px solid var(--border-2);
  background: var(--surface-2);
  color: var(--text);
  cursor: pointer;
  transition: all 0.15s ease;
}
.btn.primary {
  background: var(--yellow);
  border-color: var(--yellow);
  color: #000;
}
.btn.primary:hover:not(:disabled) { background: #ffd428; }
.btn:disabled { opacity: 0.45; cursor: not-allowed; }

.empty {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 28px;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
  letter-spacing: 0.06em;
}
.empty.err { color: var(--danger); }

.list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.row {
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 16px 18px;
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  position: relative;
}
.row::before {
  content: "";
  position: absolute;
  left: 0;
  top: 14px;
  bottom: 14px;
  width: 3px;
  background: var(--yellow);
}
.row-main {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}
.row-id {
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  color: var(--yellow);
  letter-spacing: 0.06em;
}
.row-name {
  font-size: 16px;
  font-weight: 600;
  color: var(--text);
}
.row-tag {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
}
.row-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.game-pill {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
  background: var(--surface-2);
  border: 1px solid var(--border-2);
  padding: 4px 8px;
}
.row-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-dim);
}
.age-tag {
  padding: 3px 8px;
  border: 1px solid var(--border-2);
  color: var(--text-muted);
}
.age-tag.adult {
  color: var(--success);
  border-color: rgba(132, 204, 22, 0.4);
}

@media (max-width: 720px) {
  .stats { grid-template-columns: repeat(2, 1fr); }
}
</style>
