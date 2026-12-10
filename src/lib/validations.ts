import { z } from "zod";

export type ValidationMessages = {
  parentName: string;
  email: string;
  phone: string;
  studentName: string;
  grade: string;
  date: string;
  time: string;
  message: string;
  consent: string;
  tooLong: string;
};

const defaultMessages: ValidationMessages = {
  parentName: "Please enter the parent or guardian name.",
  email: "Please enter a valid email address.",
  phone: "Please enter a valid phone number.",
  studentName: "This name is too long.",
  grade: "Please select a grade or choose 'Not sure yet'.",
  date: "Please choose a valid future date.",
  time: "Please choose a preferred time.",
  message: "Please keep your message under 2000 characters.",
  consent: "Please confirm that we may contact you about this visit.",
  tooLong: "This value is too long.",
};

const optionalText = (max: number, message: string) =>
  z
    .string()
    .trim()
    .max(max, message)
    .optional()
    .or(z.literal(""));

export function createVisitRequestSchema(
  messages: ValidationMessages = defaultMessages,
) {
  return z.object({
    parentName: z
      .string()
      .trim()
      .min(2, messages.parentName)
      .max(120, messages.tooLong),
    email: z
      .string()
      .trim()
      .min(1, messages.email)
      .max(180, messages.email)
      .email(messages.email),
    phone: z
      .string()
      .trim()
      .min(7, messages.phone)
      .max(30, messages.phone)
      .regex(/^[+()\d\s.\-]+$/, messages.phone),
    studentName: optionalText(120, messages.studentName),
    grade: optionalText(60, messages.grade),
    preferredDate: optionalText(10, messages.date).refine(
      (value) => {
        if (!value) return true;
        const selected = new Date(`${value}T12:00:00`);
        if (Number.isNaN(selected.getTime())) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const oneYear = new Date(today);
        oneYear.setFullYear(oneYear.getFullYear() + 1);
        return selected >= today && selected <= oneYear;
      },
      { message: messages.date },
    ),
    preferredTime: optionalText(40, messages.time),
    message: z
      .string()
      .trim()
      .max(2000, messages.message)
      .optional()
      .or(z.literal("")),
    consent: z.boolean().refine((value) => value === true, {
      message: messages.consent,
    }),
    /** Hidden anti-spam field: real visitors leave it empty. */
    companyWebsite: z.string().max(200, messages.tooLong).optional(),
    /** Hidden timestamp used for a minimum completion time check. */
    formStartedAt: z.number().int().positive().optional(),
  });
}

export const visitRequestSchema = createVisitRequestSchema();

export type VisitRequestInput = z.infer<typeof visitRequestSchema>;

export const visitStatuses = [
  "NEW",
  "CONTACTED",
  "SCHEDULED",
  "COMPLETED",
  "CANCELLED",
] as const;

export type PreInscriptionMessages = {
  studentName: string;
  birthDate: string;
  studentIdNumber: string;
  currentGrade: string;
  previousSchool: string;
  changeReason: string;
  heardAbout: string;
  guardianName: string;
  phone: string;
  guardianEmail: string;
  consent: string;
  tooLong: string;
};

const defaultPreInscriptionMessages: PreInscriptionMessages = {
  studentName: "Please enter the student's full name.",
  birthDate: "Please enter a valid date of birth.",
  studentIdNumber: "Please enter the CI or RUDE number.",
  currentGrade: "Please enter the grade the student currently attends.",
  previousSchool: "Please enter the previous school.",
  changeReason: "Please tell us the reason for changing schools.",
  heardAbout: "This value is too long.",
  guardianName: "Please enter the parent or guardian name.",
  phone: "Please enter a valid phone number.",
  guardianEmail: "Please enter a valid email address.",
  consent: "Please confirm that we may contact you about this application.",
  tooLong: "This value is too long.",
};

export function createPreInscriptionSchema(
  messages: PreInscriptionMessages = defaultPreInscriptionMessages,
) {
  return z.object({
    studentName: z
      .string()
      .trim()
      .min(2, messages.studentName)
      .max(160, messages.tooLong),
    birthDate: z
      .string()
      .trim()
      .min(1, messages.birthDate)
      .refine(
        (value) => {
          const selected = new Date(`${value}T12:00:00`);
          if (Number.isNaN(selected.getTime())) return false;
          const today = new Date();
          today.setHours(23, 59, 59, 999);
          const oldest = new Date("1900-01-01T00:00:00");
          return selected <= today && selected >= oldest;
        },
        { message: messages.birthDate },
      ),
    studentIdNumber: z
      .string()
      .trim()
      .min(3, messages.studentIdNumber)
      .max(40, messages.tooLong),
    currentGrade: z
      .string()
      .trim()
      .min(1, messages.currentGrade)
      .max(80, messages.tooLong),
    previousSchool: z
      .string()
      .trim()
      .min(2, messages.previousSchool)
      .max(200, messages.tooLong),
    changeReason: z
      .string()
      .trim()
      .min(5, messages.changeReason)
      .max(2000, messages.changeReason),
    heardAbout: optionalText(200, messages.heardAbout),
    guardianName: z
      .string()
      .trim()
      .min(2, messages.guardianName)
      .max(160, messages.tooLong),
    phone: z
      .string()
      .trim()
      .min(7, messages.phone)
      .max(30, messages.phone)
      .regex(/^[+()\d\s.\-]+$/, messages.phone),
    consent: z.boolean().refine((value) => value === true, {
      message: messages.consent,
    }),
    /** Hidden anti-spam field: real visitors leave it empty. */
    companyWebsite: z.string().max(200, messages.tooLong).optional(),
    /** Hidden timestamp used for a minimum completion time check. */
    formStartedAt: z.number().int().positive().optional(),
  });
}

export const preInscriptionSchema = createPreInscriptionSchema();

export type PreInscriptionInput = z.infer<typeof preInscriptionSchema>;

export const preInscriptionStatuses = [
  "NEW",
  "REVIEWING",
  "CONTACTED",
  "ADMITTED",
  "WAITLISTED",
  "REJECTED",
  "CANCELLED",
] as const;

export type PreInscriptionStatusValue =
  (typeof preInscriptionStatuses)[number];
