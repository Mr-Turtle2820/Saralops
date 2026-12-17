"use client";

import { useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { submitContact } from "@/app/actions";
import { BookCall } from "@/components/book-call";
import { CTAButton } from "@/components/cta";
import { TextAreaField, TextField } from "@/components/form-fields";
import { SectionHeader } from "@/components/section-header";
import { SuccessView } from "@/components/success-view";
import { site } from "@/config/site";
import { maxDetails, validateContact, type ContactMessage } from "@/lib/forms";

/** `children` is the column beside the form. It goes away with the form once the message is sent. */
export function ContactPageContent({ children }: { children: ReactNode }) {
  const [contact, setContact] = useState<ContactMessage>({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState<Partial<Record<keyof ContactMessage, boolean>>>({});
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState<{ delivered: boolean }>();
  const [sending, startSending] = useTransition();
  const form = useRef<HTMLFormElement>(null);

  const errors = validateContact(contact);
  /** An error shows only once its field has been left, or Send pressed. */
  const field = (name: keyof ContactMessage) => ({
    value: contact[name],
    error: touched[name] ? errors[name] : undefined,
    onBlur: () => setTouched((now) => ({ ...now, [name]: true })),
    onChange: (event: { target: { value: string } }) => setContact((now) => ({ ...now, [name]: event.target.value })),
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (Object.keys(errors).length) {
      setTouched({ name: true, email: true, message: true });
      // After the messages render, go to the first field that needs fixing.
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid]")?.focus());
      return;
    }
    setFailed(false);
    startSending(async () => {
      try {
        const result = await submitContact(contact);
        if (result.ok) {
          setSent(result);
          window.scrollTo({ top: 0 });
        } else setFailed(true);
      } catch {
        setFailed(true);
      }
    });
  };

  if (sent)
    return (
      <SuccessView
        title="Thanks for your message"
        email={contact.email.trim()}
        delivered={sent.delivered}
        restart={{
          label: "Write another message",
          onClick: () => {
            setContact((now) => ({ ...now, message: "" }));
            setTouched({});
            setSent(undefined);
          },
        }}
      />
    );

  return (
    <>
      <SectionHeader as="h1" title="Say hello" />
      <div className="mt-14 grid grid-cols-1 gap-14 @3xl:grid-cols-[2fr_3fr] @3xl:gap-20">
        <form ref={form} noValidate onSubmit={submit} className="grid max-w-[40rem] content-start gap-6 @3xl:col-start-2 @3xl:row-start-1">
          <TextField label="Your name" autoComplete="name" {...field("name")} />
          <TextField label="Email" type="email" autoComplete="email" placeholder="you@company.com" {...field("email")} />
          <TextAreaField label="Message" maxLength={maxDetails} {...field("message")} />
          {failed && (
            <p role="alert" className="text-danger">
              That didn&rsquo;t go through. Your message is still here, so try again
              {site.contactEmail && `, or email us at ${site.contactEmail}`}.
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            {/* Not taking focus on press keeps a late error message from moving the button out from under the click. */}
            <CTAButton type="submit" disabled={sending} onMouseDown={(event) => event.preventDefault()}>
              {sending ? "Sending" : "Send message"}
            </CTAButton>
            <span className="text-muted">or</span>
            <BookCall variant="primary" />
          </div>
        </form>
        <div className="@3xl:col-start-1 @3xl:row-start-1">{children}</div>
      </div>
    </>
  );
}
