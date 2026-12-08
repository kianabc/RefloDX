"use client";

import { useActionState } from "react";
import { sendInquiry, subscribe, type FormState } from "@/app/actions";
import { inquiryTypes } from "@/lib/site";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink-mute/70 transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10";
const label = "mb-1.5 block text-sm font-medium text-ink";

function Status({ state }: { state: FormState }) {
  if (!state) return null;
  return (
    <p
      role="status"
      className={`rounded-xl px-4 py-3 text-sm ${
        state.ok ? "bg-lilac text-brand-deep" : "bg-[#fff1ec] text-[#a3300f]"
      }`}
    >
      {state.message}
    </p>
  );
}

export function ContactForm({ defaultType }: { defaultType?: string }) {
  const [state, action, pending] = useActionState(sendInquiry, null);

  return (
    <form action={action} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>
            Name
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="organization" className={label}>
            Organization <span className="font-normal text-ink-mute">(optional)</span>
          </label>
          <input id="organization" name="organization" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="type" className={label}>
            I am a
          </label>
          <select id="type" name="type" defaultValue={defaultType ?? inquiryTypes[0]} className={field}>
            {inquiryTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="subject" className={label}>
          Subject
        </label>
        <input id="subject" name="subject" className={field} />
      </div>
      <div>
        <label htmlFor="message" className={label}>
          Message
        </label>
        <textarea id="message" name="message" required rows={6} className={field} />
      </div>
      {/* Honeypot field, hidden from people and assistive technology */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <Status state={state} />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgb(93_38_133/0.6)] transition-all hover:-translate-y-0.5 hover:bg-brand-deep disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
      <p className="text-xs leading-relaxed text-ink-mute">
        Please do not include patient information or personal health details.
      </p>
    </form>
  );
}

export function SubscribeForm() {
  const [state, action, pending] = useActionState(subscribe, null);
  return (
    <form action={action} className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="sub-email" className="sr-only">
          Email address
        </label>
        <input
          id="sub-email"
          name="email"
          type="email"
          required
          placeholder="you@organization.com"
          autoComplete="email"
          className={`${field} sm:flex-1`}
        />
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand disabled:opacity-60"
        >
          {pending ? "Adding…" : "Keep me informed"}
        </button>
      </div>
      <Status state={state} />
    </form>
  );
}
