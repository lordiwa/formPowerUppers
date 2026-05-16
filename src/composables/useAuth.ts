import { ref, computed, onUnmounted } from "vue";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { auth, googleProvider, ADMIN_EMAILS } from "@/lib/firebase";

const user = ref<User | null>(auth.currentUser);
const ready = ref(false);

const unsubscribe = onAuthStateChanged(auth, (u) => {
  user.value = u;
  ready.value = true;
});

// Best-effort cleanup if the module is HMR-replaced
if (import.meta.hot) {
  import.meta.hot.dispose(() => unsubscribe());
}

export function useAuth() {
  const isAuthenticated = computed(() => user.value !== null);
  const email = computed(() => user.value?.email?.toLowerCase() ?? null);
  const isAdmin = computed(
    () => !!email.value && ADMIN_EMAILS.includes(email.value)
  );

  const loginError = ref<string | null>(null);
  const loggingIn = ref(false);

  async function loginWithGoogle() {
    loggingIn.value = true;
    loginError.value = null;
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      loginError.value =
        e instanceof Error ? e.message : "No pudimos iniciar sesión.";
      throw e;
    } finally {
      loggingIn.value = false;
    }
  }

  async function logout() {
    await signOut(auth);
  }

  // Component lifecycle cleanup is unnecessary because the listener is
  // module-scoped (single shared subscription). onUnmounted noop kept for parity.
  onUnmounted(() => {});

  return {
    user,
    ready,
    isAuthenticated,
    email,
    isAdmin,
    loginWithGoogle,
    logout,
    loginError,
    loggingIn,
  };
}
