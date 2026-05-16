<script setup lang="ts">
import { watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import BrandBar from "@/components/BrandBar.vue";
import { useAuth } from "@/composables/useAuth";

const router = useRouter();
const route = useRoute();
const {
  isAuthenticated,
  isAdmin,
  loginWithGoogle,
  loginError,
  loggingIn,
  logout,
  email,
} = useAuth();

watch(
  [isAuthenticated, isAdmin],
  ([authed, admin]) => {
    if (authed && admin) {
      const redirect = typeof route.query.redirect === "string" ? route.query.redirect : "/admin";
      router.replace(redirect);
    }
  },
  { immediate: true }
);
</script>

<template>
  <div class="page">
    <BrandBar />

    <div class="card">
      <p class="eyebrow">// Acceso staff</p>
      <h1 class="title">Panel<br /><span class="accent">Poweruppers</span></h1>
      <p class="subtitle">
        Solo emails autorizados pueden ver la lista de participantes y exportar
        el CSV del evento.
      </p>

      <template v-if="!isAuthenticated">
        <button
          type="button"
          class="submit"
          :disabled="loggingIn"
          @click="loginWithGoogle"
        >
          {{ loggingIn ? "Abriendo Google..." : "Entrar con Google" }}
          <span class="arrow">→</span>
        </button>
        <p v-if="loginError" class="err">{{ loginError }}</p>
      </template>

      <template v-else>
        <p class="lead">
          Sesión iniciada como <strong>{{ email }}</strong
          >, pero ese correo no está en la lista de administradores.
        </p>
        <button type="button" class="ghost-btn" @click="logout">Cerrar sesión</button>
      </template>

      <p class="footer-note">Powered by Poweruppers</p>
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

.title {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.02em;
  margin: 0 0 10px;
}
.title .accent { color: var(--yellow); }

.subtitle,
.lead {
  font-size: 14px;
  color: var(--text-muted);
  margin: 0 0 24px;
  line-height: 1.55;
}
.lead strong {
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 13px;
}

.submit {
  width: 100%;
  height: 54px;
  margin-top: 4px;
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
.submit:hover:not(:disabled) {
  background: #ffd428;
  box-shadow: 0 0 32px rgba(239, 193, 30, 0.25);
}
.submit:disabled { opacity: 0.45; cursor: not-allowed; }
.submit .arrow {
  font-size: 18px;
  line-height: 1;
  transition: transform 0.2s ease;
}
.submit:hover:not(:disabled) .arrow { transform: translateX(3px); }

.err {
  margin-top: 12px;
  font-size: 12px;
  color: var(--danger);
  font-family: var(--font-mono);
  text-align: center;
}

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
