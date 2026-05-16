<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import BrandBar from "@/components/BrandBar.vue";
import Logo from "@/components/Logo.vue";

const route = useRoute();
const router = useRouter();

const gamertag = computed(() => {
  const tag = route.query.gamertag;
  return typeof tag === "string" && tag.length > 0 ? tag : "guerrer@";
});

function registrarOtra() {
  router.push({ name: "checkin" });
}
</script>

<template>
  <div class="page">
    <BrandBar />

    <div class="card success">
      <Logo variant="icon" :size="140" class="success-logo" />
      <p class="eyebrow">// Check-in completo</p>
      <h2>
        ¡Gracias por inscribirte,<br />
        <span class="gt">{{ gamertag }}</span
        >!
      </h2>
      <p class="lead">
        Ya eres parte de la comunidad Blizzholic en Budokan 2026.
      </p>

      <div class="next-mission">
        <p class="label"><span class="dot" />Misión activa ahora</p>
        <h3>Murloc Training Camp</h3>
        <p>
          Acércate a la tarima y únete al entrenamiento. El staff te indica
          cuándo es tu turno.
        </p>
      </div>

      <p class="surprise">
        <strong>Te esperamos para más sorpresas</strong> durante el resto del
        evento. Vamos a anunciar nuevas misiones y premios en tarima.
      </p>

      <button type="button" class="ghost-btn" @click="registrarOtra">
        Registrar a otra persona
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
.card.success {
  text-align: center;
  padding: 36px 24px 28px;
}
.card.success::before {
  content: "";
  position: absolute;
  top: 0;
  left: 24px;
  width: 56px;
  height: 6px;
  background: var(--yellow);
  border-radius: 0;
}

.success-logo {
  margin: 0 auto 24px;
  display: block;
}

.card.success .eyebrow { margin: 0 0 10px; }

h2 {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 12px;
}
h2 .gt { color: var(--yellow); }

.lead {
  color: var(--text-muted);
  font-size: 14px;
  line-height: 1.6;
  margin: 0 auto 24px;
  max-width: 340px;
}

.lead { margin-bottom: 28px; }

.next-mission {
  text-align: left;
  background: var(--surface-2);
  border: 1px solid var(--border-2);
  border-radius: 0;
  padding: 18px 18px 18px 22px;
  margin: 0 0 20px;
  position: relative;
}
.next-mission::before {
  content: "";
  position: absolute;
  left: 0;
  top: 16px;
  bottom: 16px;
  width: 3px;
  background: var(--yellow);
  border-radius: 0;
}
.next-mission .label {
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--yellow);
  margin: 0 0 6px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.next-mission .label .dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--yellow);
  box-shadow: 0 0 0 4px rgba(239, 193, 30, 0.2);
  animation: blink 1.6s ease-in-out infinite;
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}
.next-mission h3 {
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 6px;
  color: var(--text);
  letter-spacing: -0.01em;
}
.next-mission p {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.55;
  margin: 0;
}

.surprise {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.6;
  margin: 0 0 24px;
  padding: 0 8px;
}
.surprise strong { color: var(--yellow); font-weight: 700; }

.ghost-btn {
  background: transparent;
  border: 1px solid var(--border-2);
  color: var(--text-muted);
  height: 40px;
  padding: 0 20px;
  font-size: 12px;
  font-weight: 600;
  font-family: var(--font-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border-radius: 0;
  cursor: pointer;
  transition: all 0.15s ease;
}
.ghost-btn:hover {
  background: var(--surface-2);
  color: var(--text);
  border-color: var(--yellow-dim);
}
</style>
