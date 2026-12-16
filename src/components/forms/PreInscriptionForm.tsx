"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import {
  createPreInscriptionSchema,
  type PreInscriptionInput,
  type PreInscriptionMessages,
} from "@/lib/validations";
import { cn } from "@/lib/utils";

type Status =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "error"; code: string };

const inputClass =
  "mt-2 w-full border border-navy/15 bg-white px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-navy/30 focus:border-teal focus:ring-2 focus:ring-teal/15";

function toDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-red-700">
      {message}
    </p>
  );
}

export function PreInscriptionForm() {
  const t = useTranslations("PreInscription.form");
  const [submitStatus, setSubmitStatus] = useState<Status>({ state: "idle" });
  const [formStartedAt] = useState(() => Date.now());
  const successRef = useRef<HTMLDivElement>(null);

  const today = useMemo(() => {
    const value = new Date();
    value.setHours(0, 0, 0, 0);
    return value;
  }, []);

  const messages: PreInscriptionMessages = useMemo(
    () => ({
      studentName: t("errors.studentName"),
      birthDate: t("errors.birthDate"),
      studentIdNumber: t("errors.studentIdNumber"),
      currentGrade: t("errors.currentGrade"),
      previousSchool: t("errors.previousSchool"),
      changeReason: t("errors.changeReason"),
      heardAbout: t("errors.heardAbout"),
      guardianName: t("errors.guardianName"),
      phone: t("errors.phone"),
      guardianEmail: t("errors.guardianEmail"),
      consent: t("errors.consent"),
      tooLong: t("errors.tooLong"),
    }),
    [t],
  );

  const schema = useMemo(
    () => createPreInscriptionSchema(messages),
    [messages],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PreInscriptionInput>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      studentName: "",
      birthDate: "",
      studentIdNumber: "",
      currentGrade: "",
      previousSchool: "",
      changeReason: "",
      heardAbout: "",
      guardianName: "",
      phone: "",
      consent: false,
      companyWebsite: "",
    },
  });

  useEffect(() => {
    if (submitStatus.state === "success") {
      successRef.current?.focus();
    }
  }, [submitStatus.state]);

  const onSubmit = handleSubmit(async (values) => {
    setSubmitStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/pre-inscriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formStartedAt,
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; code?: string }
        | null;

      if (response.ok && result?.ok) {
        setSubmitStatus({ state: "success" });
        reset();
        return;
      }

      setSubmitStatus({ state: "error", code: result?.code ?? "unknown" });
    } catch {
      setSubmitStatus({ state: "error", code: "network" });
    }
  });

  if (submitStatus.state === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex min-h-[26rem] flex-col items-start justify-center border border-teal/25 bg-white p-8 outline-none sm:p-12"
      >
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-teal/10 text-teal-deep">
          <CheckCircle2
            aria-hidden="true"
            className="size-7"
            strokeWidth={1.6}
          />
        </span>
        <h2 className="mt-7 font-display text-3xl leading-tight text-navy">
          {t("successTitle")}
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
          {t("successBody")}
        </p>
        <button
          type="button"
          onClick={() => setSubmitStatus({ state: "idle" })}
          className="mt-8 inline-flex min-h-11 items-center rounded-full border border-navy/20 px-6 py-2.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
        >
          {t("successAgain")}
        </button>
      </div>
    );
  }

  const errorMessage = (() => {
    if (submitStatus.state !== "error") return null;
    switch (submitStatus.code) {
      case "duplicate":
        return t("errorDuplicate");
      case "rate_limited":
        return t("errorRate");
      case "unavailable":
      case "network":
      case "unknown":
        return t("errorUnavailable");
      case "spam":
        return t("errorSpam");
      case "validation":
        return t("errorValidation");
      default:
        return t("errorBody");
    }
  })();

  const labelClass =
    "font-sans text-[0.62rem] font-bold uppercase tracking-[0.16em] text-navy";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="border border-navy/10 bg-white p-6 sm:p-9 lg:p-11"
    >
      <div className="border-b border-navy/10 pb-7">
        <p className="eyebrow text-teal-deep">{t("eyebrow")}</p>
        <h2 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-4xl">
          {t("title")}
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-soft">
          {t("intro")}
        </p>
        <p className="mt-3 border-l-2 border-gold pl-4 text-xs leading-relaxed text-navy/60">
          {t("admissionsNote")}
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 size-4 shrink-0"
            strokeWidth={1.8}
          />
          <div>
            <p className="font-semibold">{t("errorTitle")}</p>
            <p className="mt-1 text-red-700">{errorMessage}</p>
          </div>
        </div>
      )}

      <div className="mt-7 grid gap-x-5 gap-y-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="studentName" className={labelClass}>
            {t("fields.studentName.label")} *
          </label>
          <input
            id="studentName"
            type="text"
            autoComplete="off"
            placeholder={t("fields.studentName.placeholder")}
            aria-invalid={Boolean(errors.studentName)}
            aria-describedby={errors.studentName ? "studentName-error" : undefined}
            className={cn(inputClass, errors.studentName && "border-red-400")}
            {...register("studentName")}
          />
          <FieldError id="studentName-error" message={errors.studentName?.message} />
        </div>

        <div>
          <label htmlFor="birthDate" className={labelClass}>
            {t("fields.birthDate.label")} *
          </label>
          <input
            id="birthDate"
            type="date"
            max={toDateInputValue(today)}
            min="1900-01-01"
            aria-invalid={Boolean(errors.birthDate)}
            aria-describedby={errors.birthDate ? "birthDate-error" : undefined}
            className={cn(inputClass, errors.birthDate && "border-red-400")}
            {...register("birthDate")}
          />
          <FieldError id="birthDate-error" message={errors.birthDate?.message} />
        </div>

        <div>
          <label htmlFor="studentIdNumber" className={labelClass}>
            {t("fields.studentIdNumber.label")} *
          </label>
          <input
            id="studentIdNumber"
            type="text"
            autoComplete="off"
            placeholder={t("fields.studentIdNumber.placeholder")}
            aria-invalid={Boolean(errors.studentIdNumber)}
            aria-describedby={
              errors.studentIdNumber ? "studentIdNumber-error" : undefined
            }
            className={cn(inputClass, errors.studentIdNumber && "border-red-400")}
            {...register("studentIdNumber")}
          />
          <FieldError
            id="studentIdNumber-error"
            message={errors.studentIdNumber?.message}
          />
        </div>

        <div>
          <label htmlFor="currentGrade" className={labelClass}>
            {t("fields.currentGrade.label")} *
          </label>
          <input
            id="currentGrade"
            type="text"
            autoComplete="off"
            placeholder={t("fields.currentGrade.placeholder")}
            aria-invalid={Boolean(errors.currentGrade)}
            aria-describedby={errors.currentGrade ? "currentGrade-error" : undefined}
            className={cn(inputClass, errors.currentGrade && "border-red-400")}
            {...register("currentGrade")}
          />
          <FieldError id="currentGrade-error" message={errors.currentGrade?.message} />
        </div>

        <div>
          <label htmlFor="previousSchool" className={labelClass}>
            {t("fields.previousSchool.label")} *
          </label>
          <input
            id="previousSchool"
            type="text"
            autoComplete="off"
            placeholder={t("fields.previousSchool.placeholder")}
            aria-invalid={Boolean(errors.previousSchool)}
            aria-describedby={
              errors.previousSchool ? "previousSchool-error" : undefined
            }
            className={cn(inputClass, errors.previousSchool && "border-red-400")}
            {...register("previousSchool")}
          />
          <FieldError
            id="previousSchool-error"
            message={errors.previousSchool?.message}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="changeReason" className={labelClass}>
            {t("fields.changeReason.label")} *
          </label>
          <textarea
            id="changeReason"
            rows={4}
            placeholder={t("fields.changeReason.placeholder")}
            aria-invalid={Boolean(errors.changeReason)}
            aria-describedby={errors.changeReason ? "changeReason-error" : undefined}
            className={cn(
              inputClass,
              "resize-y",
              errors.changeReason && "border-red-400",
            )}
            {...register("changeReason")}
          />
          <FieldError id="changeReason-error" message={errors.changeReason?.message} />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="heardAbout" className={labelClass}>
            {t("fields.heardAbout.label")}
            <span className="ml-2 font-normal normal-case tracking-normal text-navy/40">
              {t("optional")}
            </span>
          </label>
          <input
            id="heardAbout"
            type="text"
            autoComplete="off"
            placeholder={t("fields.heardAbout.placeholder")}
            aria-invalid={Boolean(errors.heardAbout)}
            className={cn(inputClass, errors.heardAbout && "border-red-400")}
            {...register("heardAbout")}
          />
          <FieldError id="heardAbout-error" message={errors.heardAbout?.message} />
        </div>

        <div>
          <label htmlFor="guardianName" className={labelClass}>
            {t("fields.guardianName.label")} *
          </label>
          <input
            id="guardianName"
            type="text"
            autoComplete="name"
            placeholder={t("fields.guardianName.placeholder")}
            aria-invalid={Boolean(errors.guardianName)}
            aria-describedby={errors.guardianName ? "guardianName-error" : undefined}
            className={cn(inputClass, errors.guardianName && "border-red-400")}
            {...register("guardianName")}
          />
          <FieldError id="guardianName-error" message={errors.guardianName?.message} />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            {t("fields.phone.label")} *
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder={t("fields.phone.placeholder")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={cn(inputClass, errors.phone && "border-red-400")}
            {...register("phone")}
          />
          <FieldError id="phone-error" message={errors.phone?.message} />
        </div>
      </div>

      {/* Honeypot: hidden from assistive technology and real visitors. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="companyWebsite">{t("honeypotLabel")}</label>
        <input
          id="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("companyWebsite")}
        />
      </div>

      <div className="mt-7 border-t border-navy/10 pt-6">
        <label
          htmlFor="consent"
          className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink-soft"
        >
          <input
            id="consent"
            type="checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 size-4 shrink-0 accent-teal"
            {...register("consent")}
          />
          <span>
            {t("consent")} <span aria-hidden="true">*</span>
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="mt-2 text-xs text-red-700">
            {errors.consent.message}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitStatus.state === "submitting"}
            className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-navy-deep transition-colors hover:bg-gold-soft disabled:cursor-wait disabled:opacity-60"
          >
            {submitStatus.state === "submitting" ? t("submitting") : t("submit")}
            <Send
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={1.8}
            />
          </button>
          <p className="text-[0.68rem] leading-relaxed text-navy/45">
            {t("privacyNote")}
          </p>
        </div>
        <p className="mt-3 text-[0.62rem] text-navy/35">{t("requiredNote")}</p>
      </div>
    </form>
  );
}
