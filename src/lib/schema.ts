import { z } from "zod";

export const BLIZZARD_GAMES = [
  "World of Warcraft",
  "Overwatch",
  "Diablo",
  "Hearthstone",
  "StarCraft",
  "Heroes of the Storm",
  "Warcraft",
] as const;

export type BlizzardGame = (typeof BLIZZARD_GAMES)[number];

export const GAME_SELECTION_MODE: "multi" | "single" = "multi";

export const EVENT_ID = "budokan-2026" as const;

/* ============================================================
   Date helpers — DD/MM/AAAA <-> Date
   ============================================================ */

export function parseDDMMYYYY(value: string): Date | null {
  const m = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return null;
  const [, dd, mm, yyyy] = m;
  const d = parseInt(dd, 10);
  const mo = parseInt(mm, 10);
  const y = parseInt(yyyy, 10);
  if (mo < 1 || mo > 12) return null;
  if (d < 1 || d > 31) return null;
  const date = new Date(y, mo - 1, d);
  if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) {
    return null;
  }
  return date;
}

export function isAdult(date: Date): boolean {
  const today = new Date();
  let age = today.getFullYear() - date.getFullYear();
  const mDiff = today.getMonth() - date.getMonth();
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < date.getDate())) age--;
  return age >= 18;
}

export function formatBirthInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length > 4) {
    return digits.slice(0, 2) + "/" + digits.slice(2, 4) + "/" + digits.slice(4);
  }
  if (digits.length > 2) {
    return digits.slice(0, 2) + "/" + digits.slice(2);
  }
  return digits;
}

/* ============================================================
   Participant schema (Zod = single source of truth)
   ============================================================ */

const birthDateField = z
  .string()
  .min(1, "Ingresa tu fecha de nacimiento.")
  .refine((v) => parseDDMMYYYY(v) !== null, "Formato inválido. Usa DD/MM/AAAA.")
  .refine((v) => {
    const d = parseDDMMYYYY(v);
    return d !== null && d <= new Date();
  }, "La fecha no puede estar en el futuro.");

export const checkInFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, "Ingresa tu nombre completo."),
  gamertag: z
    .string()
    .trim()
    .min(1, "Ingresa tu apodo o gamertag.")
    .max(24, "Máximo 24 caracteres."),
  birthDate: birthDateField,
  games: z
    .array(z.enum(BLIZZARD_GAMES))
    .min(1, "Selecciona al menos un juego."),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Debes aceptar la política para continuar." }),
  }),
});

export type CheckInFormValues = z.infer<typeof checkInFormSchema>;

export type Participant = {
  participantId: string;
  fullName: string;
  gamertag: string;
  birthDate: string;
  isAdult: boolean;
  games: BlizzardGame[];
  consent: true;
  eventId: typeof EVENT_ID;
  submittedAt: string;
};

/* ============================================================
   Participant ID — PWR-XXXXXXXX (8 chars from crypto.randomUUID)
   ============================================================ */

export function generateParticipantId(): string {
  const uuid =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  const hex = uuid.replace(/-/g, "").toUpperCase();
  return `PWR-${hex.slice(0, 8)}`;
}
