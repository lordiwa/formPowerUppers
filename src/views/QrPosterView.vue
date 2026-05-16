<script setup lang="ts">
import { ref } from "vue";
import BrandBar from "@/components/BrandBar.vue";
import QrFrame from "@/components/QrFrame.vue";
import Logo from "@/components/Logo.vue";

function defaultUrl(): string {
  const fromEnv = import.meta.env.VITE_CHECKIN_URL;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  try {
    return new URL("/", window.location.href).toString();
  } catch {
    return "https://budokan2026.web.app/";
  }
}

const url = ref(defaultUrl());

async function copyUrl() {
  try {
    await navigator.clipboard.writeText(url.value);
  } catch {
    /* ignore */
  }
}

function printPoster() {
  window.print();
}
</script>

<template>
  <div class="page">
    <BrandBar />

    <div class="poster">
      <Logo variant="full" :size="180" class="poster-logo" />
      <p class="eyebrow">// Escanea y entra</p>
      <h1 class="poster-title">
        Sal de la silla.<br />
        <span class="accent">Sube tu nivel.</span>
      </h1>
      <p class="poster-subtitle">
        Únete al Murloc Training Camp y a las sorpresas que vienen.
        Check-in en menos de 30 segundos.
      </p>

      <QrFrame :value="url" :size="280" />

      <div>
        <div class="url-display">{{ url }}</div>
      </div>

      <div class="steps">
        <div class="step">
          <div class="step-num">1</div>
          <div class="step-text">Abre la cámara de tu teléfono</div>
        </div>
        <div class="step">
          <div class="step-num">2</div>
          <div class="step-text">Escanea este código QR</div>
        </div>
        <div class="step">
          <div class="step-num">3</div>
          <div class="step-text">Completa el check-in y a misionar</div>
        </div>
      </div>
    </div>

    <div class="controls">
      <h3>// Configuración del QR</h3>
      <label for="url-input">URL de destino</label>
      <input id="url-input" v-model="url" type="text" placeholder="https://..." />
      <p class="help">
        Por defecto apunta a <code>{{ defaultUrl() }}</code
        >. Cuando despleguemos, reemplázalo con la URL pública.
      </p>
      <div class="row">
        <button type="button" class="btn primary" @click="printPoster">Imprimir QR</button>
        <a class="btn" :href="url" target="_blank" rel="noopener">Abrir formulario</a>
        <button type="button" class="btn" @click="copyUrl">Copiar URL</button>
      </div>
    </div>

    <p class="footer-note">Powered by Poweruppers · Cumplimiento LOPDP</p>
  </div>
</template>

<style scoped>
.page {
  max-width: 560px;
  margin: 0 auto;
  padding: 24px 20px 60px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.poster {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 0;
  padding: 40px 32px 36px;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.poster::before {
  content: "";
  position: absolute;
  top: 0;
  left: 32px;
  width: 80px;
  height: 6px;
  background: var(--yellow);
  border-radius: 0;
}

.poster-logo {
  margin: 0 auto 28px;
  display: block;
}

.eyebrow {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--yellow);
  margin: 10px 0 14px;
}
.poster-title {
  font-size: 38px;
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.025em;
  margin: 0 0 12px;
}
.poster-title .accent { color: var(--yellow); }
.poster-subtitle {
  font-size: 15px;
  color: var(--text-muted);
  margin: 0 auto 32px;
  line-height: 1.55;
  max-width: 380px;
}

.url-display {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-muted);
  background: var(--surface-2);
  border: 1px solid var(--border-2);
  padding: 8px 14px;
  border-radius: 0;
  margin-bottom: 28px;
  word-break: break-all;
  max-width: 100%;
  letter-spacing: 0.02em;
}

.steps {
  display: flex;
  justify-content: center;
  gap: 28px;
  text-align: left;
  margin-top: 4px;
  flex-wrap: wrap;
}
.step {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  max-width: 150px;
}
.step-num {
  flex: 0 0 auto;
  width: 26px;
  height: 26px;
  border-radius: 0;
  background: var(--yellow);
  color: #000;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}
.step-text {
  font-size: 12px;
  color: var(--text-muted);
  line-height: 1.45;
  padding-top: 4px;
}

/* ---- Dev controls ---- */
.controls {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 0;
  padding: 22px;
}
.controls h3 {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--yellow);
  margin: 0 0 14px;
}
.controls label {
  display: block;
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin: 0 0 8px;
}
.controls input[type="text"] {
  width: 100%;
  height: 42px;
  padding: 0 14px;
  font-size: 13px;
  font-family: var(--font-mono);
  color: var(--text);
  background: var(--surface-2);
  border: 1px solid var(--border-2);
  border-radius: 0;
  outline: none;
  transition: all 0.15s ease;
}
.controls input[type="text"]:focus {
  border-color: var(--yellow);
  box-shadow: 0 0 0 3px rgba(239, 193, 30, 0.18);
}
.controls .row {
  display: flex;
  gap: 8px;
  margin-top: 14px;
  flex-wrap: wrap;
}
.btn {
  height: 40px;
  padding: 0 18px;
  font-size: 12px;
  font-weight: 600;
  font-family: var(--font-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border-radius: 0;
  border: 1px solid var(--border-2);
  background: var(--surface-2);
  color: var(--text);
  cursor: pointer;
  transition: all 0.15s ease;
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}
.btn:hover { border-color: var(--yellow-dim); }
.btn.primary {
  background: var(--yellow);
  border-color: var(--yellow);
  color: #000;
}
.btn.primary:hover { background: #ffd428; }

.help {
  font-size: 11px;
  color: var(--text-dim);
  margin-top: 10px;
  line-height: 1.5;
}
.help code {
  font-family: var(--font-mono);
  background: var(--surface-2);
  padding: 2px 6px;
  border-radius: 0;
  color: var(--yellow);
  font-size: 11px;
}

@media print {
  body {
    background: #ffffff;
    background-image: none;
  }
  .controls,
  .footer-note,
  :deep(.brand-bar) {
    display: none !important;
  }
  .page {
    padding: 0;
    max-width: none;
    gap: 0;
  }
  .poster {
    background: #000000;
    border: none;
    border-radius: 0;
    padding: 60px 40px;
    min-height: 100vh;
  }
}
</style>
