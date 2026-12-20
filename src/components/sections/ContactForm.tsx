"use client";

import { useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { CircleAlert, FileUp, Info, X } from "lucide-react";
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

const MAX_FILE_BYTES = 25 * 1024 * 1024;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+()\d\s-]{7,25}$/;
const fieldOrder: FieldName[] = ["name", "email", "phone", "projectType", "message"];

const control =
  "w-full rounded-control border border-border-strong bg-paper px-4 text-body text-ink transition-colors duration-150 hover:border-ink aria-invalid:border-ink aria-invalid:border-2";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ContactForm({ copy, projectTypes }: ContactFormProps) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [fileError, setFileError] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const validate = (data: FormData): Errors => {
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const next: Errors = {};
    if (!value("name")) next.name = copy.errors.name;
    if (!emailPattern.test(value("email"))) next.email = copy.errors.email;
    const phone = value("phone");
    if (phone && !phonePattern.test(phone)) next.phone = copy.errors.phone;
    if (!value("projectType")) next.projectType = copy.errors.projectType;
    if (value("message").length < 10) next.message = copy.errors.message;
    return next;
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setSelectedFile(null);
      setFileError(null);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setSelectedFile(null);
      setFileError(copy.attachmentTooLarge);
      event.target.value = "";
      return;
    }
    setFileError(null);
    setSelectedFile(file);
  };

  const clearFile = () => {
    setSelectedFile(null);
    setFileError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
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
    if (fileError) {
      setSubmitted(false);
      fileInputRef.current?.focus();
      return;
    }
    setSubmitted(true);
  };

  const clearFieldError = (name: FieldName) => {
    if (!errors[name]) return;
    setErrors((current) => {
      const copyNext = { ...current };
      delete copyNext[name];
      return copyNext;
    });
  };

  const fieldProps = (name: FieldName) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    onInput: () => clearFieldError(name),
  });

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <Field id={`${id}-name`} label={copy.name} required={copy.required} error={errors.name} errorId={`${id}-name-error`}>
        <input type="text" autoComplete="name" enterKeyHint="next" className={cx(control, "min-h-12")} {...fieldProps("name")} />
      </Field>

      <Field id={`${id}-company`} label={copy.company} optional={copy.companyOptional}>
        <input
          id={`${id}-company`}
          name="company"
          type="text"
          autoComplete="organization"
          enterKeyHint="next"
          className={cx(control, "min-h-12")}
        />
      </Field>

      <Field id={`${id}-email`} label={copy.email} required={copy.required} error={errors.email} errorId={`${id}-email-error`}>
        <input
          type="email"
          autoComplete="email"
          inputMode="email"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          className={cx(control, "min-h-12")}
          {...fieldProps("email")}
        />
      </Field>

      <Field
        id={`${id}-phone`}
        label={copy.phone}
        optional={copy.phoneOptional}
        error={errors.phone}
        errorId={`${id}-phone-error`}
      >
        <input
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          enterKeyHint="next"
          className={cx(control, "min-h-12")}
          {...fieldProps("phone")}
        />
      </Field>

      <Field
        id={`${id}-projectType`}
        label={copy.projectType}
        required={copy.required}
        error={errors.projectType}
        errorId={`${id}-projectType-error`}
      >
        <select
          defaultValue=""
          className={cx(control, "min-h-12")}
          onChange={() => clearFieldError("projectType")}
          id={`${id}-projectType`}
          name="projectType"
          aria-invalid={errors.projectType ? true : undefined}
          aria-describedby={errors.projectType ? `${id}-projectType-error` : undefined}
        >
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

      <Field id={`${id}-location`} label={copy.location} optional={copy.locationOptional}>
        <input
          id={`${id}-location`}
          name="location"
          type="text"
          enterKeyHint="next"
          className={cx(control, "min-h-12")}
        />
      </Field>

      <Field
        id={`${id}-message`}
        label={copy.message}
        required={copy.required}
        error={errors.message}
        errorId={`${id}-message-error`}
        className="sm:col-span-2"
      >
        <textarea rows={5} className={cx(control, "resize-y py-3")} {...fieldProps("message")} />
      </Field>

      <div className="grid content-start gap-2 sm:col-span-2">
        <label htmlFor={`${id}-attachment`} className="text-small font-semibold text-ink">
          {copy.attachment}
        </label>
        <div className="flex flex-col gap-3 rounded-control border border-border-strong bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <FileUp aria-hidden size={20} strokeWidth={1.5} className="mt-0.5 shrink-0 text-accent" />
            <div>
              <input
                ref={fileInputRef}
                id={`${id}-attachment`}
                name="attachment"
                type="file"
                accept=".pdf,.dwg,.dxf,.doc,.docx,.zip"
                onChange={handleFileChange}
                aria-describedby={`${id}-attachment-hint${fileError ? ` ${id}-attachment-error` : ""}`}
                className="block w-full text-small text-ink file:mr-4 file:min-h-10 file:cursor-pointer file:rounded-control file:border file:border-border-strong file:bg-paper-2 file:px-4 file:text-small file:font-semibold file:text-ink hover:file:border-ink"
              />
              <p id={`${id}-attachment-hint`} className="mt-1.5 text-caption text-muted">
                {copy.attachmentHint}
              </p>
            </div>
          </div>
          {selectedFile && (
            <button
              type="button"
              onClick={clearFile}
              className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-control border border-border-strong px-3 text-caption font-semibold text-ink hover:border-ink"
            >
              <X aria-hidden size={14} strokeWidth={1.5} />
              {copy.attachmentClear}
            </button>
          )}
        </div>
        {selectedFile && (
          <p className="text-caption text-ink-2 tabular-nums">
            {copy.attachmentSelected}: {selectedFile.name} ({formatFileSize(selectedFile.size)})
          </p>
        )}
        {fileError && (
          <p id={`${id}-attachment-error`} className="flex items-start gap-2 text-small text-ink">
            <CircleAlert aria-hidden size={18} strokeWidth={1.5} className="mt-0.5 shrink-0" />
            {fileError}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        <Button type="submit">{copy.submit}</Button>
        <div aria-live="polite" className="mt-6">
          {submitted && (
            <p className="flex max-w-measure gap-3 border border-rule bg-paper p-4 text-small text-ink">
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
