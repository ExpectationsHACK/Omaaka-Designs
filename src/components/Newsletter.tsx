"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-blush-soft">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="font-display text-3xl sm:text-4xl mb-3">Get 10% Off Your First Order</h2>
        <p className="text-sm text-ink/60 mb-8 max-w-md mx-auto">
          Sign up for early access to new collections, private sales, and styling notes on
          ankara, adire and aso-oke from the OMAAKA atelier.
        </p>
        {submitted ? (
          <p className="text-sm font-medium">Thank you — check your inbox for your code.</p>
        ) : (
          <form
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 bg-cream border border-ink/20 px-4 py-3 text-sm focus:outline-none focus:border-ink"
            />
            <button
              type="submit"
              className="bg-ink text-cream px-6 py-3 text-xs tracking-[0.2em] uppercase font-medium hover:bg-ink-soft transition-colors"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
