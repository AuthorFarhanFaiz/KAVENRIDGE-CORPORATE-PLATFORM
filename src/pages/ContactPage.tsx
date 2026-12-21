import React, {useEffect, useState} from 'react';
import {AlertCircle, CheckCircle2, Globe, Mail, Send} from 'lucide-react';
import {ENQUIRY_TYPES, OFFICIAL_CORPORATE} from '../data/kavenridgeData';
import {XLogoIcon, YouTubeLogoIcon} from '../components/PlatformIcons';
import {SeoHead} from '../components/SeoHead';

interface ContactFormState {
  fullName: string;
  email: string;
  company: string;
  country: string;
  enquiryType: string;
  subject: string;
  message: string;
  website_url: string; // Honeypot field
}

type FieldErrors = Partial<Record<keyof ContactFormState, string>>;

function getInitialQueryDefaults(): {enquiryType: string; subject: string} {
  if (typeof window === 'undefined') {
    return {enquiryType: ENQUIRY_TYPES[0], subject: ''};
  }
  const params = new URLSearchParams(window.location.search);
  const rawType = params.get('type') || '';
  const rawSubject = params.get('subject') || '';
  const matchedType = ENQUIRY_TYPES.includes(rawType as (typeof ENQUIRY_TYPES)[number])
    ? rawType
    : ENQUIRY_TYPES[0];
  return {
    enquiryType: matchedType,
    subject: rawSubject.slice(0, 180),
  };
}

export const ContactPage: React.FC = () => {
  const [formStartedAt] = useState<number>(() => Date.now());
  const [form, setForm] = useState<ContactFormState>(() => {
    const defaults = getInitialQueryDefaults();
    return {
      fullName: '',
      email: '',
      company: '',
      country: '',
      enquiryType: defaults.enquiryType,
      subject: defaults.subject,
      message: '',
      website_url: '',
    };
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    submittedAt: string;
  } | null>(null);

  useEffect(() => {
    const defaults = getInitialQueryDefaults();
    if (defaults.subject || defaults.enquiryType !== ENQUIRY_TYPES[0]) {
      setForm((prev) => ({
        ...prev,
        enquiryType: defaults.enquiryType,
        subject: defaults.subject || prev.subject,
      }));
    }
  }, []);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(form.email.trim())) {
      next.email = 'Please enter a valid business email address.';
    }
    if (form.company.trim().length < 2) {
      next.company = 'Please enter your company or organization name.';
    }
    if (form.country.trim().length < 2) {
      next.country = 'Please specify your country or region.';
    }
    if (!ENQUIRY_TYPES.includes(form.enquiryType as (typeof ENQUIRY_TYPES)[number])) {
      next.enquiryType = 'Please select an enquiry type.';
    }
    if (form.subject.trim().length < 4) {
      next.subject = 'Please provide a brief subject (at least 4 characters).';
    }
    if (form.message.trim().length < 20) {
      next.message = 'Please provide at least 20 characters describing your enquiry.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          company: form.company,
          country: form.country,
          category: form.enquiryType,
          enquiryType: form.enquiryType,
          subject: form.subject,
          message: form.message,
          website_url: form.website_url,
          formStartedAt,
        }),
      });
      const rawText = await res.text();
      let data: {
        error?: string;
        referenceId?: string;
        submittedAt?: string;
      } = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText) as typeof data;
        } catch {
          data = {};
        }
      }
      if (!res.ok) {
        setSubmitError(
          data.error ||
            `Unable to submit your enquiry (HTTP ${res.status}). Please try again or contact us directly at ${OFFICIAL_CORPORATE.email}.`
        );
        return;
      }
      setConfirmation({
        referenceId: data.referenceId || 'KR-RECEIVED',
        submittedAt: data.submittedAt || new Date().toISOString(),
      });
      setForm({
        fullName: '',
        email: '',
        company: '',
        country: '',
        enquiryType: ENQUIRY_TYPES[0],
        subject: '',
        message: '',
        website_url: '',
      });
      setErrors({});
    } catch {
      setSubmitError(
        `Network error while submitting your enquiry. You may also contact us directly at ${OFFICIAL_CORPORATE.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (field: keyof ContactFormState, value: string) => {
    setForm((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = {...prev};
        delete copy[field];
        return copy;
      });
    }
  };

  return (
    <>
      <SeoHead
        title="Contact"
        description="Contact KAVENRIDGE GROUP OF INDUSTRIES regarding general business enquiries, strategic partnerships, investment discussions, engineering collaboration, or supplier/OEM relationships."
        path="/contact"
      />

      {/* Page Header */}
      <section className="bg-[#071321] text-white py-20 lg:py-24 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Contact KAVENRIDGE
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-3xl leading-tight">
            Corporate, Partnership &amp; Engineering Enquiries
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-2xl leading-relaxed">
            Connect directly with KAVENRIDGE GROUP OF INDUSTRIES for strategic partnerships,
            investment discussions, engineering collaboration, supplier/OEM alignment, or project
            enquiries.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Official Information Column */}
            <div className="lg:col-span-5 space-y-8">
              <div className="p-8 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-5">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#525F6E] dark:text-[#8995A3]">
                  Direct Communication
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#0B1B2B] dark:text-white">
                  Official Corporate Email
                </h2>
                <p className="text-sm leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
                  All formal business, investment, supplier, and engineering correspondence may be
                  directed to our verified corporate email address.
                </p>
                <a
                  href={`mailto:${OFFICIAL_CORPORATE.email}`}
                  className="inline-flex items-center gap-3 px-5 py-3 text-sm font-semibold bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] kr-transition break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{OFFICIAL_CORPORATE.email}</span>
                </a>

                <div className="pt-4 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-2">
                  <p className="text-xs text-[#525F6E] dark:text-[#8995A3]">
                    Official Corporate Website
                  </p>
                  <a
                    href={OFFICIAL_CORPORATE.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 text-xs font-medium text-[#0B1B2B] dark:text-[#C4CBD3] hover:underline break-all"
                  >
                    <Globe className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{OFFICIAL_CORPORATE.websiteUrl.replace('https://', '')}</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-2">
                  <p className="text-xs text-[#525F6E] dark:text-[#8995A3]">
                    Official Corporate Channels
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#0B1B2B] dark:text-[#C4CBD3]">
                    <a
                      href={OFFICIAL_CORPORATE.xUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:underline"
                    >
                      <XLogoIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>X — {OFFICIAL_CORPORATE.xHandle}</span>
                    </a>
                    <a
                      href={OFFICIAL_CORPORATE.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:underline"
                    >
                      <YouTubeLogoIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>YouTube — {OFFICIAL_CORPORATE.youtubeHandle}</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-4 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 pt-8">
                <h2 className="font-display text-lg font-semibold text-[#0B1B2B] dark:text-white">
                  Supported Enquiry Types
                </h2>
                <ul className="space-y-2.5 text-sm text-[#525F6E] dark:text-[#8995A3]">
                  {ENQUIRY_TYPES.map((typeItem) => (
                    <li key={typeItem}>• {typeItem}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Enquiry Form Column */}
            <div className="lg:col-span-7">
              {confirmation ? (
                <div
                  role="status"
                  className="p-8 lg:p-10 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/25 space-y-5"
                >
                  <div className="flex items-center gap-3 text-[#0B1B2B] dark:text-white">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <h2 className="font-display text-2xl font-semibold">Enquiry Received</h2>
                  </div>
                  <p className="text-sm leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                    Thank you for contacting {OFFICIAL_CORPORATE.companyName}. Your enquiry has
                    been recorded securely for review.
                  </p>
                  <div className="p-4 bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 text-xs space-y-1">
                    <p className="text-[#525F6E] dark:text-[#8995A3]">
                      Reference Number:{' '}
                      <span className="font-mono-tech font-medium text-[#0B1B2B] dark:text-white">
                        {confirmation.referenceId}
                      </span>
                    </p>
                    <p className="text-[#525F6E] dark:text-[#8995A3]">
                      Direct follow-up:{' '}
                      <a
                        href={`mailto:${OFFICIAL_CORPORATE.email}?subject=${encodeURIComponent(
                          `Enquiry Reference ${confirmation.referenceId}`
                        )}`}
                        className="underline text-[#0B1B2B] dark:text-white"
                      >
                        {OFFICIAL_CORPORATE.email}
                      </a>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border border-[#DCE2E8] dark:border-[#C4CBD3]/25 text-[#0B1B2B] dark:text-white hover:bg-white dark:hover:bg-[#1C2632] kr-transition"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-8 lg:p-10 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-6"
                >
                  <div className="space-y-1">
                    <h2 className="font-display text-2xl font-semibold text-[#0B1B2B] dark:text-white">
                      Send an Enquiry
                    </h2>
                    <p className="text-xs text-[#525F6E] dark:text-[#8995A3]">
                      All fields marked with * are required. Information submitted here is used
                      solely to respond to your correspondence.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-500/40 flex items-start gap-3 text-sm text-red-900 dark:text-red-200"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Honeypot field hidden from legitimate users */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website_url">Website</label>
                    <input
                      id="website_url"
                      name="website_url"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website_url}
                      onChange={(e) => updateField('website_url', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                      />
                      {errors.fullName && (
                        <p id="err-fullName" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                      >
                        Business Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                      />
                      {errors.email && (
                        <p id="err-email" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                      >
                        Company / Organization *
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? 'err-company' : undefined}
                        value={form.company}
                        onChange={(e) => updateField('company', e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                      />
                      {errors.company && (
                        <p id="err-company" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="country"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                      >
                        Country *
                      </label>
                      <input
                        id="country"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.country)}
                        aria-describedby={errors.country ? 'err-country' : undefined}
                        value={form.country}
                        onChange={(e) => updateField('country', e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                      />
                      {errors.country && (
                        <p id="err-country" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="enquiryType"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                      >
                        Enquiry Type *
                      </label>
                      <select
                        id="enquiryType"
                        required
                        value={form.enquiryType}
                        onChange={(e) => updateField('enquiryType', e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                      >
                        {ENQUIRY_TYPES.map((typeItem) => (
                          <option key={typeItem} value={typeItem}>
                            {typeItem}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                      >
                        Subject *
                      </label>
                      <input
                        id="subject"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'err-subject' : undefined}
                        value={form.subject}
                        onChange={(e) => updateField('subject', e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                      />
                      {errors.subject && (
                        <p id="err-subject" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'err-message' : undefined}
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      className="w-full p-3.5 text-sm bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                    />
                    {errors.message && (
                      <p id="err-message" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold whitespace-nowrap bg-[#0B1B2B] text-white hover:bg-[#1C2632] dark:bg-white dark:text-[#071321] dark:hover:bg-[#C4CBD3] disabled:opacity-60 kr-transition"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{submitting ? 'Submitting...' : 'Submit Enquiry'}</span>
                    </button>

                    <a
                      href={`mailto:${OFFICIAL_CORPORATE.email}?subject=${encodeURIComponent(
                        form.subject || 'Corporate Enquiry — KAVENRIDGE GROUP OF INDUSTRIES'
                      )}`}
                      className="text-xs font-medium text-[#525F6E] dark:text-[#8995A3] hover:text-[#0B1B2B] dark:hover:text-white underline"
                    >
                      Or open in email client
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
