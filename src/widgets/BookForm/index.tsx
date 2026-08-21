'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { ArrowLeft } from 'lucide-react';

import Marks from '@/components/ui/Marks';
import { BOOK_FORM_DEFAULT_STATE, CONTACT_EMAIL, INPUT_FIELDS, RADIO_FIELDS } from '@/data';

export default function BookForm() {
  const [form, setForm] = useState(BOOK_FORM_DEFAULT_STATE);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // No backend yet — the submission is handed to the mail client so nothing
    // is lost while an endpoint is wired up.
    const lines = Object.entries(form).map(([key, value]) => `${key.replace(/^_/, '')}: ${value}`);
    const body = encodeURIComponent(lines.join('\n'));
    const subject = encodeURIComponent(`Strategy call request — ${form.company || form.first}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <div className="u-wrap py-[clamp(32px,5vw,72px)]">
      <Link href="/" className="btn btn-secondary btn-mark mb-[clamp(24px,4vw,44px)] inline-flex px-3 py-2 text-[11px]">
        <ArrowLeft size={15} strokeWidth={1.5} />
        Back to site
      </Link>

      <div className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-baseline justify-between gap-6">
        <div>
          <p className="u-kicker mb-3.5">request form</p>
          <h1 className="u-h2">Tell us about the seat</h1>
        </div>
        <p className="ink-68 max-w-[42ch] text-[15px] leading-[1.6]">
          Four questions and your details. We come back with a slate and a number — usually inside two business days.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="border-t border-ink">
        <div className="grid gap-x-[clamp(20px,3vw,48px)] lg:grid-cols-2">
          {RADIO_FIELDS.map((item, i) => (
            <fieldset
              key={item.formKey}
              className={`pb-7 pt-[26px] ${i > 0 ? 'border-t border-divider' : ''} ${i === 1 ? 'lg:border-t-0' : ''}`}
            >
              <legend className="u-heading mb-4 text-[clamp(19px,2vw,24px)] uppercase leading-[1.08]">
                <span className="u-num mr-3">{String(i + 1).padStart(2, '0')}</span>
                {item.title}
              </legend>
              <div className="flex flex-col gap-2.5">
                {item.radioArray.map((radio) => (
                  <label key={radio.value} className="radio">
                    <input
                      type="radio"
                      name={item.formKey}
                      value={radio.value}
                      required
                      checked={form[item.formKey as keyof typeof form] === radio.value}
                      onChange={() => setForm((prev) => ({ ...prev, [item.formKey]: radio.value }))}
                    />
                    <span className="dot" />
                    {radio.name}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="grid gap-x-[clamp(20px,3vw,48px)] gap-y-5 border-t border-divider pb-8 pt-[26px] sm:grid-cols-2">
          {INPUT_FIELDS.map((item) => (
            <div key={item.name} className="field">
              <label htmlFor={item.name}>{item.label}</label>
              <input
                id={item.name}
                name={item.name}
                type={item.type || 'text'}
                className="input"
                required={item.required}
                value={form[item.name as keyof typeof form] as string}
                onChange={({ target: { name, value } }) => setForm((prev) => ({ ...prev, [name]: value }))}
              />
            </div>
          ))}
          <div className="field sm:col-span-2">
            <label htmlFor="message">Tell us about the work</label>
            <textarea
              id="message"
              name="message"
              className="input"
              minLength={20}
              maxLength={500}
              value={form.message}
              onChange={({ target: { name, value } }) => setForm((prev) => ({ ...prev, [name]: value }))}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 border-t border-divider pt-7">
          <button type="submit" className="btn btn-primary btn-mark blueprint px-[26px] py-[14px] text-[13px]">
            Send request
            <Marks />
          </button>
          <p className="ink-60 text-[13px]">
            {sent ? (
              <>
                Your mail client is opening with the request. Nothing arrives?{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="u-link text-accent-700">
                  Email us directly
                </a>
                .
              </>
            ) : (
              <>
                Prefer email?{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="u-link text-accent-700">
                  {CONTACT_EMAIL}
                </a>
              </>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}
