import { createRouter, createWebHistory } from "vue-router";
import { onAuthStateChanged } from "firebase/auth";
import { auth, ADMIN_EMAILS } from "@/lib/firebase";
import CheckInView from "@/views/CheckInView.vue";
import ThankYouView from "@/views/ThankYouView.vue";
import QrPosterView from "@/views/QrPosterView.vue";
import AdminView from "@/views/AdminView.vue";
import LoginView from "@/views/LoginView.vue";
import TriviaView from "@/views/TriviaView.vue";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "checkin", component: CheckInView },
    { path: "/gracias", name: "thankyou", component: ThankYouView },
    { path: "/poster", name: "poster", component: QrPosterView },
    { path: "/trivia", name: "trivia", component: TriviaView },
    { path: "/login", name: "login", component: LoginView },
    {
      path: "/admin",
      name: "admin",
      component: AdminView,
      meta: { requiresAdmin: true },
    },
    { path: "/:pathMatch(.*)*", redirect: "/" },
  ],
});

function waitForAuthReady(): Promise<void> {
  return new Promise((resolve) => {
    const unsub = onAuthStateChanged(auth, () => {
      unsub();
      resolve();
    });
  });
}

router.beforeEach(async (to) => {
  if (!to.meta.requiresAdmin) return true;
  await waitForAuthReady();
  const email = auth.currentUser?.email?.toLowerCase() ?? null;
  if (!email || !ADMIN_EMAILS.includes(email)) {
    return { name: "login", query: { redirect: to.fullPath } };
  }
  return true;
});
