import { Alert02Icon } from "@hugeicons/core-free-icons";
import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { ChoiceChip } from "./chip";
import { Icon } from "./icon";

const box = "mt-2 block w-full rounded-[10px] border bg-surface px-4 text-text outline-none! placeholder:text-muted";
const calm = "border-muted focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-soft)]";
/** A field in error is red whether or not it has focus: the accent would say "this is fine". */
const wrong = "border-danger focus:border-danger focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--danger)_45%,transparent)]";

function ErrorText({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-2 flex items-center gap-2 text-[0.9375rem] text-danger">
      <Icon icon={Alert02Icon} size={16} />
      {children}
    </p>
  );
}

type Labels = { label: string; hint?: string; error?: string };

/** Label, hint and error around one control, with the ids that tie them together for screen readers. */
function Labelled({
  label,
  hint,
  error,
  children,
}: Labels & { children: (control: { id: string; className: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-[0.9375rem] text-muted">
          {hint}
        </p>
      )}
      {children({
        id,
        className: `${box} ${error ? wrong : calm}`,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined,
      })}
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  );
}

export function TextField({ label, hint, error, ...input }: Labels & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Labelled label={label} hint={hint} error={error}>
      {({ className, ...control }) => <input {...input} {...control} className={`${className} h-12`} />}
    </Labelled>
  );
}

export function TextAreaField({ label, hint, error, ...textarea }: Labels & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Labelled label={label} hint={hint} error={error}>
      {({ className, ...control }) => (
        <textarea {...textarea} {...control} className={`${className} min-h-44 resize-y py-3 leading-relaxed`} />
      )}
    </Labelled>
  );
}

type ChoiceProps = {
  legend: string;
  name: string;
  options: readonly string[];
  error?: string;
  /** Called when focus leaves the whole group. */
  onLeave?: () => void;
} & ({ multiple: true; value: string[]; onChange: (value: string[]) => void } | { multiple?: false; value: string; onChange: (value: string) => void });

/** A set of chips: checkboxes when several can be picked, radios when one can. */
export function ChoiceField({ legend, name, options, error, onLeave, ...choice }: ChoiceProps) {
  const id = useId();
  return (
    <fieldset
      aria-describedby={error ? `${id}-error` : undefined}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) onLeave?.();
      }}
    >
      <legend className="sr-only">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => (
          <ChoiceChip
            key={option}
            label={option}
            name={name}
            value={option}
            type={choice.multiple ? "checkbox" : "radio"}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            checked={choice.multiple ? choice.value.includes(option) : choice.value === option}
            onChange={() =>
              choice.multiple
                ? choice.onChange(
                    choice.value.includes(option) ? choice.value.filter((v) => v !== option) : [...choice.value, option],
                  )
                : choice.onChange(option)
            }
          />
        ))}
      </div>
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </fieldset>
  );
}
