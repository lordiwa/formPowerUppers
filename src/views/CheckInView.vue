<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import BrandBar from "@/components/BrandBar.vue";
import TextField from "@/components/TextField.vue";
import BirthDateField from "@/components/BirthDateField.vue";
import ChipSelector from "@/components/ChipSelector.vue";
import ConsentField from "@/components/ConsentField.vue";
import { useParticipant } from "@/composables/useParticipant";
import {
  checkInFormSchema,
  type BlizzardGame,
  type CheckInFormValues,
} from "@/lib/schema";

type FormState = {
  fullName: string;
  gamertag: string;
  birthDate: string;
  games: BlizzardGame[];
  consent: boolean;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const form = reactive<FormState>({
  fullName: "",
  gamertag: "",
  birthDate: "",
  games: [],
  consent: false,
});

const errors = ref<FormErrors>({});
const router = useRouter();
const { submit, submitting, error: submitError } = useParticipant();

function validate(): FormErrors {
  const result = checkInFormSchema.safeParse(form);
  if (result.success) return {};
  const out: FormErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof FormState | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

async function onSubmit() {
  const e = validate();
  errors.value = e;
  if (Object.keys(e).length > 0) return;
  try {
    const participant = await submit(form as CheckInFormValues);
    router.push({
      name: "thankyou",
      query: {
        id: participant.participantId,
        gamertag: participant.gamertag,
      },
    });
  } catch {
    // submitError ya está seteado por el composable
  }
}
</script>

<template>
  <div class="page">
    <BrandBar />

    <form class="card" novalidate @submit.prevent="onSubmit">
      <p class="eyebrow">// Check-in Express</p>
      <h1 class="title">
        Sal de la silla.<br />
        <span class="accent">Sube tu nivel.</span>
      </h1>
      <p class="subtitle">
        Regístrate en menos de 30 segundos y entra a las misiones Poweruppers
        dentro de Budokan 2026.
      </p>

      <TextField
        id="fullName"
        v-model="form.fullName"
        label="Nombre completo"
        required
        placeholder="Ej. Goku Son"
        autocomplete="name"
        :error="errors.fullName"
      />

      <TextField
        id="gamertag"
        v-model="form.gamertag"
        label="Apodo / Gamertag"
        required
        placeholder="Ej. KameHame99"
        autocomplete="nickname"
        :maxlength="24"
        :error="errors.gamertag"
      />

      <BirthDateField v-model="form.birthDate" :error="errors.birthDate" />

      <ChipSelector v-model="form.games" :error="errors.games" />

      <ConsentField v-model="form.consent" :error="errors.consent" />

      <button type="submit" class="submit" :disabled="submitting">
        {{ submitting ? "Enviando..." : "Entrar a la misión" }}
        <span class="arrow">→</span>
      </button>

      <p v-if="submitError" class="submit-error">{{ submitError }}</p>

      <p class="footer-note">Powered by Poweruppers</p>
    </form>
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
  margin: 0 0 28px;
  line-height: 1.55;
}

.submit {
  width: 100%;
  height: 54px;
  margin-top: 12px;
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
  box-shadow: 0 0 0 0 rgba(239, 193, 30, 0);
}
.submit:hover:not(:disabled) {
  background: #ffd428;
  box-shadow: 0 0 32px rgba(239, 193, 30, 0.25);
}
.submit:active:not(:disabled) { transform: translateY(1px); }
.submit:disabled { opacity: 0.45; cursor: not-allowed; }
.submit .arrow {
  font-size: 18px;
  line-height: 1;
  transition: transform 0.2s ease;
}
.submit:hover:not(:disabled) .arrow { transform: translateX(3px); }

.submit-error {
  margin-top: 12px;
  font-size: 12px;
  color: var(--danger);
  font-family: var(--font-mono);
  text-align: center;
}
</style>
