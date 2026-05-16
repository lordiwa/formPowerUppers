import { createApp } from "vue";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "./assets/tokens.css";
import App from "./App.vue";
import { router } from "./router";

createApp(App).use(router).mount("#app");
