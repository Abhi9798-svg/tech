"use client";

import { useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { LuArrowUpRight, LuCreditCard, LuShieldCheck, LuUsers } from "react-icons/lu";
import type { EventRegistration } from "./data";

const years = ["1st year", "2nd year", "3rd year", "4th year", "PG / Other"];

const labelClass = "block text-lg font-semibold";
const controlClass =
  "mt-2 block min-h-14 w-full rounded-xl border-2 border-current/25 bg-transparent px-4 py-3 text-lg font-normal transition-colors hover:border-current/60 focus-visible:border-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";
const boxClass = "min-w-0 border-t border-current/15 pt-5";
const legendClass = "flex items-center gap-2 text-xl font-bold sm:text-2xl";
const gridClass = "grid grid-cols-1 gap-6 md:grid-cols-2";

function Optional() {
  return <span className="ml-2 text-base font-normal opacity-70">Optional</span>;
}

type FieldProps = ComponentProps<"input"> & { label: string; wide?: boolean };

function Field({ label, wide, required, ...props }: FieldProps) {
  return (
    <label className={`${labelClass} ${wide ? "md:col-span-2" : ""}`}>
      {label} {required && <span>*</span>}
      <input {...props} required={required} className={controlClass} />
    </label>
  );
}

function PhoneField(props: FieldProps) {
  return (
    <Field
      {...props}
      type="tel"
      autoComplete="tel"
      inputMode="tel"
      pattern="[0-9+() -]{8,20}"
      title="Enter a phone number with 8 to 20 digits or phone symbols."
    />
  );
}

function Member({ title, optional, children }: { title: string; optional: boolean; children: ReactNode }) {
  return (
    <fieldset className={boxClass}>
      <legend className={legendClass}>
        <LuUsers aria-hidden="true" />
        {title}
        {optional && <Optional />}
      </legend>
      <div className={gridClass}>{children}</div>
    </fieldset>
  );
}

type EventRegistrationFormProps = {
  eventTitle: string;
  isDemo: boolean;
  registration: EventRegistration;
};

export default function EventRegistrationForm({
  eventTitle,
  isDemo,
  registration,
}: EventRegistrationFormProps) {
  const [status, setStatus] = useState("");
  const isIndividual = registration.teamFormat === "individual";
  const hasMemberTwo = !isIndividual;
  const requiresMemberTwo =
    registration.teamFormat === "exactly-two" ||
    registration.teamFormat === "two-or-three";
  const hasMemberThree =
    registration.teamFormat === "two-or-three" ||
    registration.teamFormat === "demo-team";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      `${eventTitle} demo form passed local validation. Registration and payment have not been submitted or saved.`,
    );
  }

  return (
    <motion.section
      id="registration"
      className="border-b border-[var(--border)] bg-[var(--surface)]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="event-shell py-20 sm:py-28">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
      <div className="lg:sticky lg:top-28">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
          Registration · {eventTitle}
        </p>
        <h2 className="my-4 text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
          {isIndividual ? "Join the challenge" : "Bring your team"}.
        </h2>
        <p className="text-lg leading-relaxed text-[var(--muted)] sm:text-xl">
          {registration.teamSize} · {registration.fee}
          {isDemo && " · Sample event details; confirm official information with organizers."}
        </p>
      </div>

      <form className="grid gap-8" onSubmit={handleSubmit}>
        <div className={gridClass}>
          <Field wide required label="College name" name="collegeName" autoComplete="organization" />
          {!isIndividual && (
            <Field required label="Team name" name="teamName" autoComplete="organization-title" />
          )}
          <Field
            required
            label={isIndividual ? "Participant full name" : "Team leader full name"}
            name="leaderName"
            autoComplete="name"
          />
          <Field
            required
            label={isIndividual ? "Participant roll number" : "Leader roll number"}
            name="leaderRollNumber"
          />
          <Field
            required
            label={isIndividual ? "Participant department" : "Leader department"}
            name="leaderDepartment"
          />
          <label className={labelClass}>
            {isIndividual ? "Year of study" : "Leader year of study"} <span>*</span>
            <select name="leaderYear" defaultValue="" required className={controlClass}>
              <option value="" disabled className="bg-white text-black">
                Select year
              </option>
              {years.map((year) => (
                <option key={year} value={year} className="bg-white text-black">
                  {year}
                </option>
              ))}
            </select>
          </label>
          <PhoneField
            required
            label={isIndividual ? "Mobile number" : "Leader mobile number"}
            name="leaderMobile"
          />
          <Field
            wide
            required
            label={isIndividual ? "Email address" : "Leader email address"}
            name="leaderEmail"
            type="email"
            autoComplete="email"
          />
        </div>

        {hasMemberTwo && (
          <Member title="Member 2" optional={!requiresMemberTwo}>
            <Field label="Member 2 full name" name="memberTwoName" autoComplete="name" required={requiresMemberTwo} />
            <Field label="Member 2 roll number" name="memberTwoRollNumber" required={requiresMemberTwo} />
            <Field label="Member 2 college name" name="memberTwoCollege" autoComplete="organization" required={requiresMemberTwo} />
            <PhoneField label="Member 2 mobile number" name="memberTwoMobile" />
          </Member>
        )}

        {hasMemberThree && (
          <Member title="Member 3" optional>
            <Field label="Member 3 full name" name="memberThreeName" autoComplete="name" />
            <Field label="Member 3 roll number" name="memberThreeRollNumber" />
            <Field label="Member 3 college name" name="memberThreeCollege" autoComplete="organization" />
            <PhoneField label="Member 3 mobile number" name="memberThreeMobile" />
          </Member>
        )}

        <label className={labelClass}>
          Notes for the organizers <Optional />
          <textarea
            name="organizerNotes"
            rows={4}
            maxLength={1000}
            placeholder="Share a project title, accessibility request, or question."
            className={`${controlClass} resize-y`}
          />
        </label>

        <fieldset className={boxClass}>
          <legend className={legendClass}>
            <LuCreditCard aria-hidden="true" />
            Fee &amp; payment
          </legend>
          <div className="grid gap-4 text-lg leading-relaxed">
            <p>
              <strong>{registration.fee}</strong> · {registration.teamSize}
            </p>
            {registration.upiId && registration.payee ? (
              <>
                <p className="break-words">
                  UPI ID: <strong>{registration.upiId}</strong> · Payee: {registration.payee}
                </p>
                <p>
                  Verify these payment details with the organizers before paying. This demo does not
                  process payments.
                </p>
                <Field required label="UPI transaction ID / UTR" name="upiTransactionId" />
                <label className="flex items-start gap-3">
                  <input
                    name="paymentConfirmation"
                    type="checkbox"
                    required
                    className="mt-1.5 size-5 shrink-0"
                  />
                  <span>
                    I confirm I have paid the fee to the displayed UPI ID and understand payment
                    remains pending until verified by the organizers.
                  </span>
                </label>
              </>
            ) : (
              <p>
                Payment method and instructions are not collected here. Confirm the current fee and
                payment process with the event organizers.
              </p>
            )}
          </div>
        </fieldset>

        <div className="flex items-start gap-3 text-lg">
          <LuShieldCheck aria-hidden="true" className="mt-1 shrink-0" />
          <span>Demo form · Details remain in this browser and are not sent or stored.</span>
        </div>
        <button
          type="submit"
          className="flex min-h-16 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-current text-xl font-bold transition-colors hover:bg-current/10"
        >
          {isIndividual ? "Validate participant form" : "Validate team form"}
          <LuArrowUpRight aria-hidden="true" />
        </button>
        <p className="text-lg" role="status" aria-live="polite">
          {status}
        </p>
      </form>
      </div>
      </div>
    </motion.section>
  );
}