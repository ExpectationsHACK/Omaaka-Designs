"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useToast } from "@/lib/toast-context";
import { SpinnerIcon } from "@/components/icons";

export default function OrderStatusForm({
  initialStatus,
  action,
}: {
  initialStatus: string;
  action: (formData: FormData) => Promise<void>;
}) {
  const [status, setStatus] = useState(initialStatus);
  const [pending, startTransition] = useTransition();
  const { showToast } = useToast();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      try {
        await action(formData);
        showToast(`Order status updated to "${status}".`, "success");
      } catch {
        showToast("Failed to update order status.", "error");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <select
        name="status"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border border-line px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-ink"
      >
        <option value="pending">Pending</option>
        <option value="fulfilled">Fulfilled</option>
        <option value="cancelled">Cancelled</option>
      </select>
      <button
        type="submit"
        disabled={pending}
        className="bg-ink text-cream px-6 py-2.5 text-xs tracking-[0.15em] uppercase font-medium hover:bg-ink-soft transition-colors disabled:opacity-50 inline-flex items-center gap-2"
      >
        {pending && <SpinnerIcon className="w-3.5 h-3.5" />}
        Save
      </button>
    </form>
  );
}
