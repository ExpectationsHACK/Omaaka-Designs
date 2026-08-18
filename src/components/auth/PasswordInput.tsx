"use client";

import { useState } from "react";

export default function PasswordInput({
  name,
  autoComplete,
  minLength,
  required = true,
  dark = false,
}: {
  name: string;
  autoComplete?: string;
  minLength?: number;
  required?: boolean;
  dark?: boolean;
}) {
  const [visible, setVisible] = useState(false);

  const inputClasses = dark
    ? "w-full bg-transparent border border-cream/30 text-cream px-4 py-3 pr-11 text-sm focus:outline-none focus:border-cream"
    : "w-full border border-line px-4 py-3 pr-11 text-sm focus:outline-none focus:border-ink";
  const iconClasses = dark
    ? "absolute right-0 top-0 h-full px-3 flex items-center text-cream/50 hover:text-cream transition-colors"
    : "absolute right-0 top-0 h-full px-3 flex items-center text-ink/40 hover:text-ink transition-colors";

  return (
    <div className="relative">
      <input
        required={required}
        name={name}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        minLength={minLength}
        className={inputClasses}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        className={iconClasses}
      >
        {visible ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 3l18 18" />
            <path d="M10.6 5.2A10.6 10.6 0 0 1 12 5c6.5 0 10 7 10 7a13.3 13.3 0 0 1-3.1 3.9M6.6 6.6C4 8.3 2 12 2 12s3.5 7 10 7a10.4 10.4 0 0 0 4.4-1" />
            <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
          </svg>
        )}
      </button>
    </div>
  );
}
