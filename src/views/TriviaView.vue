<script setup lang="ts">
import { computed, ref } from "vue";
import BrandBar from "@/components/BrandBar.vue";
import {
  FRANCHISE_LABELS,
  FRANCHISE_ORDER,
  LOSE_WRONG,
  OPTION_LETTERS,
  WIN_CORRECT,
  pickDeck,
  type Franchise,
  type Question,
} from "@/data/trivia";

type Phase = "pick" | "playing" | "done";
type ModeKey = Franchise | "mix";

const phase = ref<Phase>("pick");
const mode = ref<ModeKey>("mix");
const deck = ref<Question[]>([]);
const cursor = ref(0);
const correctCount = ref(0);
const wrongCount = ref(0);
const selectedIndex = ref<number | null>(null);
const showHint = ref(false);
const result = ref<"won" | "lost" | null>(null);

const currentQuestion = computed<Question | null>(() =>
  phase.value === "playing" ? deck.value[cursor.value] ?? null : null
);

const answered = computed(() => selectedIndex.value !== null);

function startGame(m: ModeKey) {
  mode.value = m;
  deck.value = pickDeck(m);
  cursor.value = 0;
  correctCount.value = 0;
  wrongCount.value = 0;
  selectedIndex.value = null;
  showHint.value = false;
  result.value = null;
  phase.value = "playing";
}

function answer(i: number) {
  if (answered.value) return;
  selectedIndex.value = i;
  const q = currentQuestion.value;
  if (!q) return;
  if (i === q.correctIndex) {
    correctCount.value++;
    if (correctCount.value >= WIN_CORRECT) {
      result.value = "won";
    }
  } else {
    wrongCount.value++;
    if (wrongCount.value >= LOSE_WRONG) {
      result.value = "lost";
    }
  }
}

function next() {
  if (result.value !== null) {
    phase.value = "done";
    return;
  }
  cursor.value++;
  selectedIndex.value = null;
  showHint.value = false;
  if (cursor.value >= deck.value.length) {
    // Ran out of questions before win/lose threshold (shouldn't happen normally)
    result.value = correctCount.value > wrongCount.value ? "won" : "lost";
    phase.value = "done";
  }
}

function playAgain() {
  phase.value = "pick";
}

function optionClass(i: number) {
  if (!answered.value) return "";
  const q = currentQuestion.value!;
  if (i === q.correctIndex) return "is-correct";
  if (i === selectedIndex.value) return "is-wrong";
  return "is-dim";
}

const modeOptions: { key: ModeKey; label: string; subtitle: string }[] = [
  { key: "mix", label: "Mezcla total", subtitle: "Las 60 preguntas del universo Blizzard" },
  ...FRANCHISE_ORDER.map((f) => ({
    key: f,
    label: FRANCHISE_LABELS[f],
    subtitle: "15 preguntas",
  })),
];
</script>

<template>
  <div class="page">
    <BrandBar />

    <!-- ============================================================
         PHASE: PICK
         ============================================================ -->
    <div v-if="phase === 'pick'" class="card">
      <p class="eyebrow">// Trivia Blizzholic</p>
      <h1 class="title">
        Demuestra<br />
        <span class="accent">cuánto sabes.</span>
      </h1>
      <p class="subtitle">
        Acierta {{ WIN_CORRECT }} preguntas para ganar. {{ LOSE_WRONG }} errores
        y se acaba. Elige tu universo.
      </p>

      <button
        v-for="m in modeOptions"
        :key="m.key"
        type="button"
        class="mode-card"
        @click="startGame(m.key)"
      >
        <div class="mode-card-text">
          <div class="mode-card-label">{{ m.label }}</div>
          <div class="mode-card-sub">{{ m.subtitle }}</div>
        </div>
        <span class="mode-card-arrow">→</span>
      </button>
    </div>

    <!-- ============================================================
         PHASE: PLAYING
         ============================================================ -->
    <div v-else-if="phase === 'playing' && currentQuestion" class="card">
      <div class="hud">
        <div class="hud-side hud-correct">
          <span class="hud-label">Aciertos</span>
          <div class="hud-dots">
            <span
              v-for="n in WIN_CORRECT"
              :key="`c${n}`"
              class="dot"
              :class="{ filled: n <= correctCount }"
            />
          </div>
        </div>
        <div class="hud-side hud-wrong">
          <span class="hud-label">Errores</span>
          <div class="hud-dots">
            <span
              v-for="n in LOSE_WRONG"
              :key="`w${n}`"
              class="dot dot-wrong"
              :class="{ filled: n <= wrongCount }"
            />
          </div>
        </div>
      </div>

      <p class="eyebrow">
        // {{ FRANCHISE_LABELS[currentQuestion.franchise] }}
      </p>

      <h2 class="question">{{ currentQuestion.question }}</h2>

      <div class="options">
        <button
          v-for="(opt, i) in currentQuestion.options"
          :key="i"
          type="button"
          class="option"
          :class="optionClass(i)"
          :disabled="answered"
          @click="answer(i)"
        >
          <span class="option-letter">{{ OPTION_LETTERS[i] }}</span>
          <span class="option-text">{{ opt }}</span>
        </button>
      </div>

      <button
        v-if="!showHint && !answered"
        type="button"
        class="hint-btn"
        @click="showHint = true"
      >
        Mostrar pista
      </button>

      <div v-if="showHint || answered" class="hint">
        <span class="hint-tag">Pista</span>
        {{ currentQuestion.hint }}
      </div>

      <button
        v-if="answered"
        type="button"
        class="submit"
        @click="next"
      >
        {{ result !== null ? "Ver resultado" : "Siguiente" }}
        <span class="arrow">→</span>
      </button>
    </div>

    <!-- ============================================================
         PHASE: DONE
         ============================================================ -->
    <div v-else class="card done" :class="`done--${result}`">
      <p class="eyebrow">// {{ result === "won" ? "Victoria" : "Game over" }}</p>
      <h2 class="result-title">
        <template v-if="result === 'won'">
          ¡Lo<br /><span class="accent">lograste!</span>
        </template>
        <template v-else>
          ¡Casi!<br /><span class="accent">Otra vez será.</span>
        </template>
      </h2>

      <div class="result-stats">
        <div class="result-stat">
          <div class="result-stat-num">{{ correctCount }}</div>
          <div class="result-stat-label">Aciertos</div>
        </div>
        <div class="result-stat">
          <div class="result-stat-num">{{ wrongCount }}</div>
          <div class="result-stat-label">Errores</div>
        </div>
      </div>

      <button type="button" class="submit" @click="playAgain">
        Jugar otra vez
        <span class="arrow">→</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.page {
  max-width: 480px;
  margin: 0 auto;
  padding: 24px 20px 60px;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 0;
  padding: 28px 24px;
  position: relative;
  overflow: hidden;
}
.card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 24px;
  width: 56px;
  height: 4px;
  background: var(--yellow);
  border-radius: 0;
}

/* ---- Pick phase ---- */
.title {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.02em;
  margin: 0 0 10px;
}
.title .accent { color: var(--yellow); }

.subtitle {
  font-size: 14px;
  color: var(--text-muted);
  margin: 0 0 24px;
  line-height: 1.55;
}

.mode-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 16px 18px;
  margin-bottom: 10px;
  background: var(--surface-2);
  border: 1px solid var(--border-2);
  border-radius: 0;
  color: var(--text);
  text-align: left;
  cursor: pointer;
  font-family: var(--font-display);
  transition: all 0.15s ease;
}
.mode-card:hover {
  border-color: var(--yellow);
  background: #1f1f1f;
}
.mode-card-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.mode-card-label {
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.01em;
}
.mode-card-sub {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-dim);
}
.mode-card-arrow {
  font-size: 20px;
  color: var(--yellow);
  font-weight: 700;
  transition: transform 0.15s ease;
}
.mode-card:hover .mode-card-arrow {
  transform: translateX(4px);
}

/* ---- Playing phase ---- */
.hud {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
}
.hud-side {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.hud-wrong { align-items: flex-end; }
.hud-label {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-dim);
}
.hud-dots {
  display: flex;
  gap: 6px;
}
.dot {
  width: 10px;
  height: 10px;
  background: transparent;
  border: 1.5px solid var(--border-2);
  border-radius: 0;
  transition: all 0.2s ease;
}
.dot.filled {
  background: var(--yellow);
  border-color: var(--yellow);
}
.dot-wrong.filled {
  background: var(--danger);
  border-color: var(--danger);
}

.question {
  font-size: 22px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  margin: 0 0 24px;
  color: var(--text);
}

.options {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
}
.option {
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  min-height: 54px;
  padding: 12px 16px;
  background: var(--surface-2);
  border: 1px solid var(--border-2);
  border-radius: 0;
  color: var(--text);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition: all 0.15s ease;
}
.option:hover:not(:disabled) {
  border-color: var(--yellow);
  background: #1f1f1f;
}
.option:disabled { cursor: default; }

.option-letter {
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--bg);
  border: 1px solid var(--border-2);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
}
.option-text {
  flex: 1;
  line-height: 1.4;
}

.option.is-correct {
  border-color: var(--success);
  background: rgba(132, 204, 22, 0.08);
}
.option.is-correct .option-letter {
  background: var(--success);
  border-color: var(--success);
  color: #000;
}
.option.is-wrong {
  border-color: var(--danger);
  background: rgba(248, 113, 113, 0.08);
}
.option.is-wrong .option-letter {
  background: var(--danger);
  border-color: var(--danger);
  color: #000;
}
.option.is-dim { opacity: 0.45; }

.hint-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  background: transparent;
  border: 1px dashed var(--border-2);
  border-radius: 0;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.15s ease;
  margin-bottom: 14px;
}
.hint-btn:hover {
  border-color: var(--yellow);
  color: var(--yellow);
}

.hint {
  background: var(--surface-2);
  border-left: 3px solid var(--yellow);
  padding: 12px 14px;
  margin-bottom: 18px;
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.55;
}
.hint-tag {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--yellow);
  margin-right: 8px;
}

.submit {
  width: 100%;
  height: 54px;
  font-size: 15px;
  font-weight: 700;
  font-family: var(--font-display);
  letter-spacing: 0.02em;
  color: #000;
  background: var(--yellow);
  border: 0;
  border-radius: 0;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.08s ease, box-shadow 0.15s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.submit:hover {
  background: #ffd428;
  box-shadow: 0 0 32px rgba(239, 193, 30, 0.25);
}
.submit:active { transform: translateY(1px); }
.submit .arrow {
  font-size: 18px;
  line-height: 1;
  transition: transform 0.2s ease;
}
.submit:hover .arrow { transform: translateX(3px); }

/* ---- Done phase ---- */
.done { text-align: center; padding: 36px 24px 28px; }
.done::before { height: 6px; }
.done--won::before { background: var(--yellow); }
.done--lost::before { background: var(--danger); }

.result-title {
  font-size: 36px;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.025em;
  margin: 12px 0 28px;
}
.result-title .accent { color: var(--yellow); }
.done--lost .result-title .accent { color: var(--danger); }

.result-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 28px;
}
.result-stat {
  background: var(--surface-2);
  border: 1px solid var(--border-2);
  padding: 18px 12px;
  position: relative;
}
.result-stat::before {
  content: "";
  position: absolute;
  top: 0;
  left: 14px;
  width: 24px;
  height: 3px;
  background: var(--yellow);
}
.result-stat-num {
  font-size: 36px;
  font-weight: 700;
  color: var(--text);
  line-height: 1;
  margin-bottom: 6px;
}
.result-stat-label {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-muted);
}
</style>
