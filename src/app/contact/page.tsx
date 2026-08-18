"use client";

import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20">
      <p className="text-xs tracking-[0.25em] uppercase text-blush font-medium mb-2 text-center">
        We&rsquo;d love to hear from you
      </p>
      <h1 className="font-display text-4xl sm:text-5xl mb-10 text-center">Contact Us</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16 text-center">
        <div>
          <p className="text-xs tracking-[0.15em] uppercase font-medium mb-2">Email</p>
          <p className="text-sm text-ink/60">hello@omaaka.com</p>
        </div>
        <div>
          <p className="text-xs tracking-[0.15em] uppercase font-medium mb-2">Live Chat</p>
          <p className="text-sm text-ink/60">Mon–Fri, 9am–6pm GMT</p>
        </div>
        <div>
          <p className="text-xs tracking-[0.15em] uppercase font-medium mb-2">Returns</p>
          <p className="text-sm text-ink/60">30 days, free & easy</p>
        </div>
      </div>

      {sent ? (
        <p className="text-center text-sm font-medium">
          Thank you — a member of our team will be in touch shortly.
        </p>
      ) : (
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <input
              required
              placeholder="Name"
              className="border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink"
            />
            <input
              required
              type="email"
              placeholder="Email"
              className="border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink"
            />
          </div>
          <textarea
            required
            rows={5}
            placeholder="How can we help?"
            className="w-full border border-line px-4 py-3 text-sm focus:outline-none focus:border-ink"
          />
          <button
            type="submit"
            className="bg-ink text-cream px-10 py-4 text-xs tracking-[0.2em] uppercase font-medium hover:bg-ink-soft transition-colors"
          >
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}
