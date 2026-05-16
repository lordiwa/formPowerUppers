import { ref, onUnmounted } from "vue";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  type Unsubscribe,
} from "firebase/firestore";
import { db, PARTICIPANTS_COLLECTION } from "@/lib/firebase";
import type { Participant } from "@/lib/schema";

export type ParticipantRow = Participant & { _id: string };

export function useParticipants() {
  const items = ref<ParticipantRow[]>([]);
  const loading = ref(true);
  const error = ref<string | null>(null);

  const q = query(
    collection(db, PARTICIPANTS_COLLECTION),
    orderBy("submittedAt", "desc")
  );

  const unsub: Unsubscribe = onSnapshot(
    q,
    (snap) => {
      items.value = snap.docs.map((d) => {
        const data = d.data() as Participant;
        return { ...data, _id: d.id };
      });
      loading.value = false;
    },
    (err) => {
      error.value = err.message;
      loading.value = false;
    }
  );

  onUnmounted(() => unsub());

  return { items, loading, error };
}
