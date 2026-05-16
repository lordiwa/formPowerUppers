<script setup lang="ts">
import Logo from "@/components/Logo.vue";

defineProps<{ event?: string }>();
</script>

<template>
  <div class="brand-bar">
    <Logo variant="compact" :size="24" />
    <div class="brand-event">{{ event ?? "Budokan Quito · 16–17 May" }}</div>
  </div>
</template>

<style scoped>
.brand-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
  padding: 0 4px;
}
.brand-event {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-dim);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
</style>
