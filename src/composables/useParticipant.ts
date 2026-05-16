import { ref } from "vue";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, PARTICIPANTS_COLLECTION } from "@/lib/firebase";
import {
  checkInFormSchema,
  generateParticipantId,
  parseDDMMYYYY,
  isAdult,
  EVENT_ID,
  type CheckInFormValues,
  type Participant,
} from "@/lib/schema";

export function useParticipant() {
  const submitting = ref(false);
  const error = ref<string | null>(null);

  async function submit(values: CheckInFormValues): Promise<Participant> {
    submitting.value = true;
    error.value = null;
    try {
      const parsed = checkInFormSchema.parse(values);
      const date = parseDDMMYYYY(parsed.birthDate);
      if (!date) throw new Error("Fecha inválida.");

      const participant: Participant = {
        participantId: generateParticipantId(),
        fullName: parsed.fullName,
        gamertag: parsed.gamertag,
        birthDate: date.toISOString().slice(0, 10),
        isAdult: isAdult(date),
        games: parsed.games,
        consent: true,
        eventId: EVENT_ID,
        submittedAt: new Date().toISOString(),
      };

      await addDoc(collection(db, PARTICIPANTS_COLLECTION), {
        ...participant,
        createdAt: serverTimestamp(),
      });

      return participant;
    } catch (e) {
      error.value =
        e instanceof Error
          ? e.message
          : "No pudimos guardar tu registro. Inténtalo de nuevo.";
      throw e;
    } finally {
      submitting.value = false;
    }
  }

  return { submit, submitting, error };
}
