import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
  consent?: string;
}

export const GeneralEnquiryForm: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [category, setCategory] = useState('general');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSummary, setPreparedSummary] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (contact.trim().length < 5) next.contact = 'Please provide a valid phone number or email address.';
    if (message.trim().length < 10) next.message = 'Please enter a brief enquiry message (at least 10 characters).';
    if (!consent) next.consent = 'Please confirm that you have not included sensitive case details.';
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedSummary(null);
      return;
    }

    // Honest local boundary: no live backend endpoint or official Trust email configured yet.
    // Prepare a copyable enquiry summary rather than displaying a false "sent" confirmation.
    setPreparedSummary(
      `Name: ${name.trim()} | Contact: ${contact.trim()} | Category: ${category} | Message: ${message.trim()}`,
    );
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-lg" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
        <div className="flex flex-col gap-xs">
          <label htmlFor="enquiry-name" className="font-label text-label-sm text-on-surface">
            Full Name
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'err-name' : undefined}
            className="w-full rounded bg-surface border border-outline px-md py-sm font-body text-body-md text-on-surface placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-secondary focus:outline-none"
          />
          {errors.name && (
            <span id="err-name" className="font-body text-body-sm text-error">
              {errors.name}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-xs">
          <label htmlFor="enquiry-contact" className="font-label text-label-sm text-on-surface">
            Phone or Email
          </label>
          <input
            id="enquiry-contact"
            name="contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
            placeholder="Phone number or email address"
            aria-invalid={Boolean(errors.contact)}
            aria-describedby={errors.contact ? 'err-contact' : undefined}
            className="w-full rounded bg-surface border border-outline px-md py-sm font-body text-body-md text-on-surface placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-secondary focus:outline-none"
          />
          {errors.contact && (
            <span id="err-contact" className="font-body text-body-sm text-error">
              {errors.contact}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-xs">
        <label htmlFor="enquiry-category" className="font-label text-label-sm text-on-surface">
          Enquiry Category
        </label>
        <select
          id="enquiry-category"
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded bg-surface border border-outline px-md py-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-secondary focus:outline-none"
        >
          <option value="General Trust Enquiry">General Trust Enquiry</option>
          <option value="Education Scholarships">Education Scholarships</option>
          <option value="Community Welfare">Community Welfare</option>
          <option value="Meezan Family Counselling">Meezan Family Counselling</option>
          <option value="Darul Qaza">Darul Qaza</option>
          <option value="SPAN Nikah">SPAN Nikah</option>
          <option value="SPAN International Academy">SPAN International Academy</option>
          <option value="MCCI">MCCI</option>
          <option value="Volunteering & Supporting SPAN">Volunteering &amp; Supporting SPAN</option>
        </select>
      </div>

      <div className="flex flex-col gap-xs">
        <label htmlFor="enquiry-message" className="font-label text-label-sm text-on-surface">
          Message
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          placeholder="Briefly describe how we can direct your enquiry..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'err-message' : undefined}
          className="w-full rounded bg-surface border border-outline px-md py-sm font-body text-body-md text-on-surface placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-secondary focus:outline-none"
        />
        {errors.message && (
          <span id="err-message" className="font-body text-body-sm text-error">
            {errors.message}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-xs">
        <label className="inline-flex items-start gap-sm cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 rounded border-outline text-primary focus:ring-secondary"
          />
          <span className="font-body text-body-sm text-muted">
            I confirm this is a general enquiry and does not contain sensitive family-case,
            medical, financial, or matrimonial records.
          </span>
        </label>
        {errors.consent && (
          <span className="font-body text-body-sm text-error">{errors.consent}</span>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-md pt-xs">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-sm px-xl py-md rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2"
        >
          <span>Prepare Enquiry</span>
        </button>
        <span className="font-body text-body-sm text-muted">
          Online submission endpoint pending official Trust email configuration.
        </span>
      </div>

      {preparedSummary && (
        <div
          role="status"
          className="border-l-2 border-accent-cyan bg-surface-ice pl-md pr-md py-md flex items-start gap-sm"
        >
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-xs">
            <p className="font-label text-label-lg text-on-surface">
              Online Dispatch Not Yet Connected — Enquiry Summary Prepared
            </p>
            <p className="font-body text-body-sm text-muted">
              To avoid misrouting your message, nothing was transmitted automatically. Please share
              this enquiry at our Pune Trust office ({SITE_CONFIG.address.short}) or contact the
              specific institutional desk listed above.
            </p>
            <p className="font-body text-body-sm text-on-surface bg-surface p-sm border border-outline-subtle rounded">
              {preparedSummary}
            </p>
          </div>
        </div>
      )}
    </form>
  );
};
