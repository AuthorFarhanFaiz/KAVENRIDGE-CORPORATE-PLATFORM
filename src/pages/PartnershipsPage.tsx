import React, {useState} from 'react';
import {AlertCircle, CheckCircle2, Mail, Send} from 'lucide-react';
import {OFFICIAL_CORPORATE, PARTNERSHIP_TRACKS} from '../data/kavenridgeData';
import {SeoHead} from '../components/SeoHead';

const TARGET_PARTNERS = [
  'International Investors & Strategic Capital',
  'Electrical, Renewable & Industrial Engineering Firms',
  'OEMs, Switchgear & Solar Equipment Manufacturers',
  'EPC Contractors & Infrastructure Developers',
  'Clean Energy & Automation Technology Providers',
  'Industrial Facility Operators & Institutional Organizations',
];

const PARTNERSHIP_CATEGORIES = [
  'Strategic Partnership',
  'Investment Discussion',
  'Engineering Collaboration',
  'Supplier / OEM Enquiry',
  'Project Discussion',
] as const;

interface PartnershipFormState {
  fullName: string;
  email: string;
  company: string;
  country: string;
  enquiryType: string;
  subject: string;
  message: string;
  website_url: string;
}

type FieldErrors = Partial<Record<keyof PartnershipFormState, string>>;

export const PartnershipsPage: React.FC = () => {
  const [formStartedAt] = useState<number>(() => Date.now());
  const [form, setForm] = useState<PartnershipFormState>({
    fullName: '',
    email: '',
    company: '',
    country: '',
    enquiryType: PARTNERSHIP_CATEGORIES[0],
    subject: '',
    message: '',
    website_url: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    submittedAt: string;
  } | null>(null);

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
      next.company = 'Please enter your organization or firm name.';
    }
    if (form.country.trim().length < 2) {
      next.country = 'Please specify your country or region.';
    }
    if (form.subject.trim().length < 4) {
      next.subject = 'Please provide a brief partnership subject (at least 4 characters).';
    }
    if (form.message.trim().length < 20) {
      next.message = 'Please provide at least 20 characters outlining your partnership interest.';
    }
    return next;
  };

  const updateField = (field: keyof PartnershipFormState, value: string) => {
    setForm((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = {...prev};
        delete copy[field];
        return copy;
      });
    }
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
      const data = (await res.json()) as {
        error?: string;
        referenceId?: string;
        submittedAt?: string;
      };
      if (!res.ok) {
        setSubmitError(data.error || 'Unable to submit your partnership enquiry.');
        return;
      }
      setConfirmation({
        referenceId: data.referenceId || 'KR-PARTNER',
        submittedAt: data.submittedAt || new Date().toISOString(),
      });
      setForm({
        fullName: '',
        email: '',
        company: '',
        country: '',
        enquiryType: PARTNERSHIP_CATEGORIES[0],
        subject: '',
        message: '',
        website_url: '',
      });
      setErrors({});
    } catch {
      setSubmitError(
        `Network error while submitting your partnership enquiry. You may also contact us directly at ${OFFICIAL_CORPORATE.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Partnerships & Strategic Alliances"
        description="Explore strategic investment, engineering, technology, OEM supplier, and industrial partnership opportunities with KAVENRIDGE GROUP OF INDUSTRIES."
        path="/partnerships"
      />

      {/* Page Header */}
      <section className="bg-[#071321] text-white py-20 lg:py-28 border-b border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8995A3]">
            Collaboration &amp; Growth
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight max-w-4xl leading-tight">
            Strategic Partnerships, Investment &amp; Engineering Alliances
          </h1>
          <p className="text-base sm:text-lg text-[#C4CBD3] max-w-3xl leading-relaxed">
            KAVENRIDGE GROUP OF INDUSTRIES is building collaborative pathways with international
            capital, engineering consultancies, technology providers, OEMs, EPC contractors, and
            industrial organizations.
          </p>
        </div>
      </section>

      {/* Who We Seek to Partner With */}
      <section className="py-16 lg:py-20 bg-[#F4F6F8] dark:bg-[#0B1B2B] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
              Counterparty Alignment
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1B2B] dark:text-white">
              Who We Collaborate With
            </h2>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TARGET_PARTNERS.map((partner) => (
              <div
                key={partner}
                className="p-5 bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 text-sm font-medium text-[#0B1B2B] dark:text-[#C4CBD3]"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Six Partnership Tracks A-F */}
      <section className="py-16 lg:py-24 bg-white dark:bg-[#071321] border-b border-[#DCE2E8] dark:border-[#C4CBD3]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
              Six Partnership Tracks
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#0B1B2B] dark:text-white">
              Structured Engagement Areas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PARTNERSHIP_TRACKS.map((track) => (
              <article
                key={track.index}
                className="p-8 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#525F6E] dark:text-[#8995A3]">
                    <span className="font-mono-tech">Track {track.index}</span>
                    <span className="truncate">{track.audience}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#0B1B2B] dark:text-white">
                    {track.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                    {track.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                    Collaboration Scope
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#525F6E] dark:text-[#8995A3]">
                    {track.collaborationScope.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Enquiry Form */}
      <section id="partnership-enquiry" className="py-16 lg:py-24 bg-[#F4F6F8] dark:bg-[#0B1B2B]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#525F6E] dark:text-[#8995A3]">
              Open a Dialogue
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#0B1B2B] dark:text-white">
              Partnership Enquiry
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#525F6E] dark:text-[#8995A3]">
              Organizations interested in strategic investment discussions, engineering alliances,
              OEM supply channels, or industrial project collaboration may submit an enquiry below
              or write directly to our executive desk.
            </p>

            <div className="p-6 bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0B1B2B] dark:text-white">
                Direct Partnership Desk
              </p>
              <a
                href={`mailto:${OFFICIAL_CORPORATE.email}?subject=${encodeURIComponent(
                  'Strategic Partnership Enquiry — KAVENRIDGE'
                )}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0B1B2B] dark:text-white hover:underline break-all"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{OFFICIAL_CORPORATE.email}</span>
              </a>
              <p className="text-xs text-[#525F6E] dark:text-[#8995A3]">
                All discussions are exploratory and conducted with full transparency regarding
                KAVENRIDGE&apos;s emerging stage, without implied financial guarantees.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            {confirmation ? (
              <div
                role="status"
                className="p-8 lg:p-10 bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/25 space-y-5"
              >
                <div className="flex items-center gap-3 text-[#0B1B2B] dark:text-white">
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-semibold">
                    Partnership Enquiry Received
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#1C2632] dark:text-[#C4CBD3]">
                  Thank you for initiating a partnership conversation with KAVENRIDGE GROUP OF
                  INDUSTRIES. Your submission has been logged for executive review.
                </p>
                <div className="p-4 bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 text-xs space-y-1">
                  <p className="text-[#525F6E] dark:text-[#8995A3]">
                    Reference Number:{' '}
                    <span className="font-mono-tech font-medium text-[#0B1B2B] dark:text-white">
                      {confirmation.referenceId}
                    </span>
                  </p>
                  <p className="text-[#525F6E] dark:text-[#8995A3]">
                    Direct Email:{' '}
                    <a href={`mailto:${OFFICIAL_CORPORATE.email}`} className="underline">
                      {OFFICIAL_CORPORATE.email}
                    </a>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border border-[#DCE2E8] dark:border-[#C4CBD3]/25 text-[#0B1B2B] dark:text-white hover:bg-[#F4F6F8] dark:hover:bg-[#1C2632] kr-transition"
                >
                  Submit Another Partnership Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-8 lg:p-10 bg-white dark:bg-[#071321] border border-[#DCE2E8] dark:border-[#C4CBD3]/15 space-y-6"
              >
                {submitError && (
                  <div
                    role="alert"
                    className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-500/40 flex items-start gap-3 text-sm text-red-900 dark:text-red-200"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="hidden" aria-hidden="true">
                  <label htmlFor="partner_website_url">Website</label>
                  <input
                    id="partner_website_url"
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
                      htmlFor="p-fullName"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="p-fullName"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'p-err-fullName' : undefined}
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                    />
                    {errors.fullName && (
                      <p id="p-err-fullName" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="p-email"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                    >
                      Business Email *
                    </label>
                    <input
                      id="p-email"
                      type="email"
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'p-err-email' : undefined}
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                    />
                    {errors.email && (
                      <p id="p-err-email" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="p-company"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                    >
                      Company / Organization *
                    </label>
                    <input
                      id="p-company"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'p-err-company' : undefined}
                      value={form.company}
                      onChange={(e) => updateField('company', e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                    />
                    {errors.company && (
                      <p id="p-err-company" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="p-country"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                    >
                      Country *
                    </label>
                    <input
                      id="p-country"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.country)}
                      aria-describedby={errors.country ? 'p-err-country' : undefined}
                      value={form.country}
                      onChange={(e) => updateField('country', e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                    />
                    {errors.country && (
                      <p id="p-err-country" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                        {errors.country}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="p-type"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                    >
                      Partnership Area *
                    </label>
                    <select
                      id="p-type"
                      required
                      value={form.enquiryType}
                      onChange={(e) => updateField('enquiryType', e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                    >
                      {PARTNERSHIP_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="p-subject"
                      className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                    >
                      Subject *
                    </label>
                    <input
                      id="p-subject"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'p-err-subject' : undefined}
                      value={form.subject}
                      onChange={(e) => updateField('subject', e.target.value)}
                      className="w-full h-11 px-3.5 text-sm bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                    />
                    {errors.subject && (
                      <p id="p-err-subject" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="p-message"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0B1B2B] dark:text-[#C4CBD3] mb-2"
                  >
                    Partnership Overview &amp; Objectives *
                  </label>
                  <textarea
                    id="p-message"
                    rows={5}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'p-err-message' : undefined}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    className="w-full p-3.5 text-sm bg-[#F4F6F8] dark:bg-[#0B1B2B] border border-[#DCE2E8] dark:border-[#C4CBD3]/20 text-[#0B1B2B] dark:text-white focus:outline-none focus:border-[#0B1B2B] dark:focus:border-[#C4CBD3]"
                  />
                  {errors.message && (
                    <p id="p-err-message" className="mt-1.5 text-xs text-red-700 dark:text-red-300">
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
                    <span>{submitting ? 'Submitting...' : 'Submit Partnership Enquiry'}</span>
                  </button>

                  <a
                    href={`mailto:${OFFICIAL_CORPORATE.email}?subject=${encodeURIComponent(
                      form.subject || 'Partnership Enquiry — KAVENRIDGE GROUP OF INDUSTRIES'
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
      </section>
    </>
  );
};
