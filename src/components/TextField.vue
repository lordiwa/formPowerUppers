<script setup lang="ts">
defineProps<{
  id: string;
  label: string;
  modelValue: string;
  required?: boolean;
  error?: string | null;
  placeholder?: string;
  autocomplete?: string;
  inputmode?: "text" | "numeric" | "tel" | "email";
  maxlength?: number;
  hint?: string;
}>();

defineEmits<{ (e: "update:modelValue", value: string): void }>();
</script>

<template>
  <div class="field">
    <label :for="id" class="field-label">
      {{ label }}<span v-if="required" class="req">*</span>
    </label>
    <input
      :id="id"
      type="text"
      :value="modelValue"
      :placeholder="placeholder"
      :autocomplete="autocomplete"
      :inputmode="inputmode"
      :maxlength="maxlength"
      :class="{ invalid: !!error }"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <div v-if="error" class="error-msg">{{ error }}</div>
    <div v-else-if="hint" class="hint">{{ hint }}</div>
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

input {
  width: 100%;
  height: 48px;
  padding: 0 14px;
  font-size: 15px;
  font-family: var(--font-display);
  color: var(--text);
  background: var(--surface-2);
  border: 1px solid var(--border-2);
  border-radius: 0;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}
input::placeholder { color: #52525b; }
input:focus {
  border-color: var(--yellow);
  box-shadow: 0 0 0 3px rgba(239, 193, 30, 0.18);
  background: #1f1f1f;
}
input.invalid { border-color: var(--danger); }
input.invalid:focus { box-shadow: 0 0 0 3px rgba(248, 113, 113, 0.15); }
</style>
