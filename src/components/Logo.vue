<script setup lang="ts">
import logoFullUrl from "@/assets/logo-poweruppers-dark.jpeg";
import logoMarkUrl from "@/assets/logo-mark-dark.png";

withDefaults(
  defineProps<{
    variant?: "icon" | "compact" | "full";
    size?: number;
  }>(),
  { variant: "compact", size: 20 }
);
</script>

<template>
  <!-- Full lockup: PNG real con wordmark + tagline (poster impreso) -->
  <img
    v-if="variant === 'full'"
    class="logo logo--full"
    :src="logoFullUrl"
    alt="Poweruppers"
    :style="{ width: `${size}px` }"
  />

  <!-- Icon-only: PNG del mark (fondo oscuro) -->
  <img
    v-else-if="variant === 'icon'"
    class="logo logo--icon"
    :src="logoMarkUrl"
    alt="Poweruppers"
    :style="{ width: `${size}px` }"
  />

  <!-- Compact: PNG del icono + texto inline (BrandBar horizontal) -->
  <div v-else class="logo logo--compact">
    <img
      class="logo-mark"
      :src="logoMarkUrl"
      :style="{ width: `${size}px` }"
      alt=""
      aria-hidden="true"
    />
    <div class="logo-text">
      <div class="word">
        <span class="word-power">POWER</span><span class="word-uppers">UPPERS</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.logo--compact {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  line-height: 1;
}

.logo-mark { display: block; flex: 0 0 auto; height: auto; }

.logo-text {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.word {
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1;
  display: flex;
  flex-direction: row;
  gap: 4px;
  font-size: 13px;
}
.word-power { color: var(--text); }
.word-uppers { color: var(--yellow); }

.logo--full,
.logo--icon {
  display: block;
  height: auto;
  max-width: 100%;
}
</style>
