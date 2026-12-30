import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
} from 'lucide-react';
import { CONTACT } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  const trimmedEmail = values.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (for example, name@example.com).';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject line.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message before continuing.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedDraft, setValidatedDraft] = useState<FormValues | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleFieldChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (validatedDraft) {
      setValidatedDraft(null);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedDraft(null);
      return;
    }

    setErrors({});
    setValidatedDraft({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraftMessage = async () => {
    if (!validatedDraft) {
      return;
    }
    const formatted = `To: ${CONTACT.email}\nSubject: ${validatedDraft.subject}\nFrom: ${validatedDraft.name} (${validatedDraft.email})\n\n${validatedDraft.message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  const buildMailtoHref = (draft: FormValues) => {
    const body = `Hi Adikeshav,\n\n${draft.message}\n\n— ${draft.name}\n${draft.email}`;
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      draft.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Verified Contact Channels */}
          <div className="lg:col-span-5">
            <SectionHeader
              index="07."
              title="Contact"
              description="Reach out directly via email or connect on GitHub and LinkedIn."
            />

            <ul className="mt-10 space-y-3">
              <li className="glass-card-interactive rounded-2xl p-5">
                <p className="text-xs text-[#A1A1AA]">Email</p>
                <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-mono text-sm text-[#F5F1E8] break-all underline decoration-[#D6B875]/35 underline-offset-4 transition-colors duration-150 hover:text-[#F2D89A] hover:decoration-[#F2D89A]"
                  >
                    {CONTACT.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-glass-secondary inline-flex min-h-9 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#D6B875]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#D6B875]" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </li>

              <li className="glass-card-interactive rounded-2xl p-5">
                <p className="text-xs text-[#A1A1AA]">GitHub</p>
                <a
                  href={CONTACT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-1.5 inline-flex items-center gap-1.5 font-mono text-sm text-[#F5F1E8] transition-colors duration-150 hover:text-[#F2D89A]"
                >
                  <span>{CONTACT.githubHandle}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#D6B875] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>

              <li className="glass-card-interactive rounded-2xl p-5">
                <p className="text-xs text-[#A1A1AA]">LinkedIn</p>
                <a
                  href={CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-1.5 inline-flex items-center gap-1.5 font-mono text-sm text-[#F5F1E8] break-all transition-colors duration-150 hover:text-[#F2D89A]"
                >
                  <span>{CONTACT.linkedinLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#D6B875] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column: Validated Contact Form (Honest Backend Behavior) */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D6B875]/15 pb-5">
                <h3 className="font-display text-xl font-semibold text-[#F5F1E8]">
                  Compose a Message
                </h3>
                <p className="text-xs text-[#A1A1AA]">
                  Client-side validation · Prepares an email draft
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#F5F1E8]/90"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(event) => handleFieldChange('name', event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Enter your name"
                      className={`mt-2 block w-full rounded-lg border bg-[#08090B]/90 px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-zinc-600 transition-colors duration-150 focus:outline-none ${
                        errors.name
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#D6B875]'
                      }`}
                    />
                    {errors.name ? (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#F5F1E8]/90"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(event) => handleFieldChange('email', event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@example.com"
                      className={`mt-2 block w-full rounded-lg border bg-[#08090B]/90 px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-zinc-600 transition-colors duration-150 focus:outline-none ${
                        errors.email
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#D6B875]'
                      }`}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#F5F1E8]/90"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(event) => handleFieldChange('subject', event.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="Internship inquiry or project collaboration"
                    className={`mt-2 block w-full rounded-lg border bg-[#08090B]/90 px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-zinc-600 transition-colors duration-150 focus:outline-none ${
                      errors.subject
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#D6B875]'
                    }`}
                  />
                  {errors.subject ? (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#F5F1E8]/90"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(event) => handleFieldChange('message', event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Write your message..."
                    className={`mt-2 block w-full resize-y rounded-lg border bg-[#08090B]/90 px-3.5 py-2.5 text-sm leading-relaxed text-[#F5F1E8] placeholder:text-zinc-600 transition-colors duration-150 focus:outline-none ${
                      errors.message
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#D6B875]'
                    }`}
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="btn-gold-primary inline-flex min-h-11 items-center justify-center rounded-xl px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
                  >
                    Validate &amp; Prepare Email
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setValues(INITIAL_VALUES);
                      setErrors({});
                      setValidatedDraft(null);
                    }}
                    className="inline-flex min-h-11 items-center justify-center px-3 py-2 text-sm text-[#A1A1AA] transition-colors duration-150 hover:text-[#F5F1E8]"
                  >
                    Clear Form
                  </button>
                </div>
              </form>

              {/* Honest post-validation action notice (does NOT pretend to send) */}
              {validatedDraft ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-[#D6B875]/35 bg-[#08090B]/85 p-5"
                >
                  <div className="flex items-start gap-3">
                    <Info
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D6B875]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-base font-semibold text-[#F5F1E8]">
                        Form validated — ready to send via your email client
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                        This static portfolio does not send emails automatically. Open your email app addressed to{' '}
                        <span className="font-mono text-[#F5F1E8]">{CONTACT.email}</span> or copy the formatted message below.
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={buildMailtoHref(validatedDraft)}
                          className="btn-gold-primary inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open in Email App</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyDraftMessage}
                          className="btn-glass-secondary inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0"
                        >
                          {copiedMessage ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#D6B875]" aria-hidden="true" />
                              <span>Message Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5 text-[#D6B875]" aria-hidden="true" />
                              <span>Copy Formatted Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
