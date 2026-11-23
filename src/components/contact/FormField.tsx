import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface BaseFieldProps {
  readonly id: string;
  readonly label: string;
  readonly hint?: string;
  readonly error?: string;
  readonly required?: boolean;
}

type InputFieldProps = BaseFieldProps &
  InputHTMLAttributes<HTMLInputElement> & { readonly as?: "input" };

type TextareaFieldProps = BaseFieldProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & { readonly as: "textarea" };

export type FormFieldProps = InputFieldProps | TextareaFieldProps;

export function FormField(props: FormFieldProps): React.ReactElement {
  const { id, label, hint, error, required = false } = props;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : "", error ? errorId : "", props["aria-describedby"]]
    .filter(Boolean)
    .join(" ") || undefined;
  const sharedClasses = "mt-2 block min-h-11 w-full rounded-md border bg-bg px-3 py-3 font-sans text-base text-text outline-none transition-colors placeholder:text-text-muted focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <div>
      <label htmlFor={id} className="font-mono text-label text-text">
        {label} {required ? "(required) *" : "(optional)"}
      </label>
      {hint && <p id={hintId} className="mt-1 font-sans text-small text-text-muted">{hint}</p>}
      {props.as === "textarea" ? (
        <TextareaControl
          {...props}
          id={id}
          className={`${sharedClasses} min-h-36 resize-y ${error ? "border-error" : "border-border-control"}`}
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          required={required}
        />
      ) : (
        <InputControl
          {...props}
          id={id}
          className={`${sharedClasses} ${error ? "border-error" : "border-border-control"}`}
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          required={required}
        />
      )}
      {error && (
        <p id={errorId} className="mt-2 flex gap-2 font-sans text-small text-error" role="alert">
          <span aria-hidden="true">!</span>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

function InputControl({
  id,
  label: _label,
  hint: _hint,
  error: _error,
  as: _as,
  ...fieldProps
}: InputFieldProps): React.ReactElement {
  void _label;
  void _hint;
  void _error;
  void _as;
  return <input {...fieldProps} id={id} />;
}

function TextareaControl({
  id,
  label: _label,
  hint: _hint,
  error: _error,
  as: _as,
  ...fieldProps
}: TextareaFieldProps): React.ReactElement {
  void _label;
  void _hint;
  void _error;
  void _as;
  return <textarea {...fieldProps} id={id} />;
}
