<script setup lang="ts">
import { BLIZZARD_GAMES, GAME_SELECTION_MODE, type BlizzardGame } from "@/lib/schema";

const props = defineProps<{
  modelValue: BlizzardGame[];
  error?: string | null;
  mode?: "multi" | "single";
}>();

const emit = defineEmits<{ (e: "update:modelValue", value: BlizzardGame[]): void }>();

function toggle(game: BlizzardGame) {
  const mode = props.mode ?? GAME_SELECTION_MODE;
  if (mode === "single") {
    emit("update:modelValue", [game]);
    return;
  }
  const next = props.modelValue.includes(game)
    ? props.modelValue.filter((g) => g !== game)
    : [...props.modelValue, game];
  emit("update:modelValue", next);
}

function isSelected(game: BlizzardGame): boolean {
  return props.modelValue.includes(game);
}
</script>

<template>
  <div class="field">
    <label class="field-label">
      Juego principal de Blizzard<span class="req">*</span>
    </label>
    <div class="chips" role="group" aria-label="Juegos">
      <button
        v-for="g in BLIZZARD_GAMES"
        :key="g"
        type="button"
        class="chip"
        :class="{ selected: isSelected(g), invalid: !!error }"
        :aria-pressed="isSelected(g)"
        @click="toggle(g)"
      >
        {{ g }}
      </button>
    </div>
    <div v-if="error" class="error-msg">{{ error }}</div>
    <div v-else class="hint">
      {{ (mode ?? GAME_SELECTION_MODE) === "single" ? "Selecciona uno." : "Puedes seleccionar varios." }}
    </div>
  </div>
</template>

<style scoped>
.field { margin-bottom: 18px; }

.field-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 8px;
}
.req {
  color: var(--yellow);
  margin-left: 4px;
}
.hint {
  font-size: 12px;
  color: var(--text-dim);
  margin-top: 6px;
  line-height: 1.4;
}
.error-msg {
  font-size: 12px;
  color: var(--danger);
  margin-top: 6px;
  line-height: 1.4;
  font-family: var(--font-mono);
  letter-spacing: 0.02em;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.chip {
  display: inline-flex;
  align-items: center;
  height: 38px;
  padding: 0 14px;
  font-size: 13px;
  font-weight: 500;
  font-family: var(--font-display);
  background: var(--surface-2);
  border: 1px solid var(--border-2);
  color: var(--text-muted);
  border-radius: 0;
  cursor: pointer;
  user-select: none;
  transition: all 0.15s ease;
}
.chip:hover {
  border-color: var(--yellow-dim);
  color: var(--text);
}
.chip.selected {
  background: var(--yellow);
  border-color: var(--yellow);
  color: #000;
  font-weight: 700;
}
.chip.invalid { border-color: var(--danger); }
</style>
