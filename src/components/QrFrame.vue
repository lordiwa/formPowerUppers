<script setup lang="ts">
import { ref, watchEffect } from "vue";
import QRCode from "qrcode";

const props = defineProps<{
  value: string;
  size?: number;
}>();

const dataUrl = ref<string>("");

watchEffect(async () => {
  try {
    dataUrl.value = await QRCode.toDataURL(props.value || " ", {
      errorCorrectionLevel: "M",
      margin: 1,
      width: props.size ?? 280,
      color: { dark: "#0a0a0a", light: "#ffffff" },
    });
  } catch {
    dataUrl.value = "";
  }
});
</script>

<template>
  <div class="qr-wrap">
    <span class="qr-corner tl" />
    <span class="qr-corner tr" />
    <span class="qr-corner bl" />
    <span class="qr-corner br" />
    <div class="qr-frame">
      <img v-if="dataUrl" :src="dataUrl" :width="size ?? 280" :height="size ?? 280" alt="QR check-in" />
    </div>
  </div>
</template>

<style scoped>
.qr-wrap {
  display: inline-block;
  position: relative;
  margin-bottom: 24px;
}
.qr-frame {
  display: inline-block;
  padding: 18px;
  background: #ffffff;
  border-radius: 0;
  position: relative;
  z-index: 1;
  line-height: 0;
}
.qr-frame img {
  display: block;
}
/* Yellow glow halo */
.qr-wrap::before {
  content: "";
  position: absolute;
  inset: -10px;
  background: var(--yellow);
  border-radius: 0;
  z-index: 0;
  filter: blur(0);
  opacity: 1;
}
/* Corner brackets */
.qr-corner {
  position: absolute;
  width: 24px;
  height: 24px;
  border: 3px solid var(--yellow);
  z-index: 2;
}
.qr-corner.tl {
  top: -14px;
  left: -14px;
  border-right: 0;
  border-bottom: 0;
}
.qr-corner.tr {
  top: -14px;
  right: -14px;
  border-left: 0;
  border-bottom: 0;
}
.qr-corner.bl {
  bottom: -14px;
  left: -14px;
  border-right: 0;
  border-top: 0;
}
.qr-corner.br {
  bottom: -14px;
  right: -14px;
  border-left: 0;
  border-top: 0;
}
</style>
