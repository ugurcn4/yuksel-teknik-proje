"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CircleAlert, Info } from "lucide-react";
import type { Dictionary } from "@/i18n/get-dictionary";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/cx";

type FormCopy = Dictionary["contact"]["form"];
type FieldName = keyof FormCopy["errors"];
type Errors = Partial<Record<FieldName, string>>;

type ContactFormProps = {
  copy: FormCopy;
  projectTypes: { value: string; label: string }[];
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fieldOrder: FieldName[] = ["name", "email", "projectType", "message"];

const control =
  "w-full rounded-control border border-border-strong bg-paper-2 px-4 text-body text-ink transition-colors duration-150 hover:border-ink aria-invalid:border-ink aria-invalid:border-2";

export function ContactForm({ copy, projectTypes }: ContactFormProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (data: FormData): Errors => {
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const next: Errors = {};
    if (!value("name")) next.name = copy.errors.name;
    if (!emailPattern.test(value("email"))) next.email = copy.errors.email;
    if (!value("projectType")) next.projectType = copy.errors.projectType;
    if (value("message").length < 10) next.message = copy.errors.message;
    return next;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate(new FormData(event.currentTarget));
    setErrors(next);
    const firstInvalid = fieldOrder.find((name) => next[name]);
    if (firstInvalid) {
      setSubmitted(false);
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setSubmitted(true);
  };

  const fieldProps = (name: FieldName) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
  });

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <Field id={`${id}-name`} label={copy.name} required={copy.required} error={errors.name} errorId={`${id}-name-error`}>
        <input type="text" autoComplete="name" className={cx(control, "min-h-12")} {...fieldProps("name")} />
      </Field>

      <Field id={`${id}-email`} label={copy.email} required={copy.required} error={errors.email} errorId={`${id}-email-error`}>
        <input type="email" autoComplete="email" inputMode="email" className={cx(control, "min-h-12")} {...fieldProps("email")} />
      </Field>

      <Field id={`${id}-company`} label={copy.company} optional={copy.companyOptional}>
        <input
          id={`${id}-company`}
          name="company"
          type="text"
          autoComplete="organization"
          className={cx(control, "min-h-12")}
        />
      </Field>

      <Field
        id={`${id}-projectType`}
        label={copy.projectType}
        required={copy.required}
        error={errors.projectType}
        errorId={`${id}-projectType-error`}
      >
        <select defaultValue="" className={cx(control, "min-h-12")} {...fieldProps("projectType")}>
          <option value="" disabled>
            {copy.projectTypePlaceholder}
          </option>
          {projectTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id={`${id}-message`}
        label={copy.message}
        required={copy.required}
        error={errors.message}
        errorId={`${id}-message-error`}
        className="sm:col-span-2"
      >
        <textarea rows={6} className={cx(control, "resize-y py-3")} {...fieldProps("message")} />
      </Field>

      <div className="sm:col-span-2">
        <Button type="submit">{copy.submit}</Button>
        <div aria-live="polite" className="mt-6">
          {submitted && (
            <p className="flex max-w-measure gap-3 bg-paper-2 p-4 text-small text-ink">
              <Info aria-hidden size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
              {copy.notConnected}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  required?: string;
  optional?: string;
  error?: string;
  errorId?: string;
  className?: string;
  children: ReactNode;
};

function Field({ id, label, required, optional, error, errorId, className, children }: FieldProps) {
  return (
    <div className={cx("grid content-start gap-2", className)}>
      <label htmlFor={id} className="text-small font-semibold text-ink">
        {label}
        {required && <span className="font-normal text-muted"> ({required})</span>}
        {optional && <span className="font-normal text-muted"> ({optional})</span>}
      </label>
      {children}
      {error && (
        <p id={errorId} className="flex items-start gap-2 text-small text-ink">
          <CircleAlert aria-hidden size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
