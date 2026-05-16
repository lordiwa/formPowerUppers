<script setup lang="ts">
defineProps<{
  modelValue: boolean;
  error?: string | null;
}>();

defineEmits<{ (e: "update:modelValue", value: boolean): void }>();
</script>

<template>
  <div class="field">
    <div class="consent" :class="{ invalid: !!error }">
      <input
        id="consent"
        type="checkbox"
        :checked="modelValue"
        @change="$emit('update:modelValue', ($event.target as HTMLInputElement).checked)"
      />
      <label for="consent">
        Acepto que mis datos sean recopilados para mi participación en la comunidad
        y actividades.
        <span class="legal-tag">CUMPLIMIENTO LOPDP · OBLIGATORIO</span>
      </label>
    </div>
    <div v-if="error" class="error-msg">{{ error }}</div>
  </div>
</template>

<style scoped>
.field { margin-bottom: 18px; }
.error-msg {
  font-size: 12px;
  color: var(--danger);
  margin-top: 6px;
  line-height: 1.4;
  font-family: var(--font-mono);
  letter-spacing: 0.02em;
}

.consent {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 16px;
  background: var(--surface-2);
  border: 1px solid var(--border-2);
  border-radius: 0;
  transition: border-color 0.15s ease;
}
.consent.invalid { border-color: var(--danger); }
.consent input[type="checkbox"] {
  flex: 0 0 auto;
  appearance: none;
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  margin: 1px 0 0;
  border: 1.5px solid var(--border-2);
  border-radius: 0;
  background: var(--bg);
  cursor: pointer;
  position: relative;
  transition: all 0.15s ease;
}
.consent input[type="checkbox"]:hover { border-color: var(--yellow-dim); }
.consent input[type="checkbox"]:checked {
  background: var(--yellow);
  border-color: var(--yellow);
}
.consent input[type="checkbox"]:checked::after {
  content: "";
  position: absolute;
  left: 5px;
  top: 1px;
  width: 6px;
  height: 11px;
  border: solid #000;
  border-width: 0 2.5px 2.5px 0;
  transform: rotate(45deg);
}
.consent label {
  font-size: 13px;
  color: var(--text);
  line-height: 1.55;
  cursor: pointer;
}
.consent .legal-tag {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--yellow);
  margin-top: 6px;
}
</style>
