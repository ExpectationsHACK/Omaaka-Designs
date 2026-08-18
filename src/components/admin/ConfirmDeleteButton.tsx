"use client";

import { useState, useTransition } from "react";
import Modal from "@/components/Modal";
import { useToast } from "@/lib/toast-context";
import { TrashIcon, SpinnerIcon } from "@/components/icons";

export default function ConfirmDeleteButton({
  action,
  itemLabel,
  successMessage,
}: {
  action: () => Promise<void>;
  itemLabel: string;
  successMessage?: string;
}) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const { showToast } = useToast();

  const handleConfirm = () => {
    startTransition(async () => {
      try {
        await action();
        showToast(successMessage ?? `${itemLabel} deleted.`, "success");
      } catch {
        showToast(`Failed to delete ${itemLabel.toLowerCase()}.`, "error");
      } finally {
        setOpen(false);
      }
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-xs text-red-600 hover:underline inline-flex items-center gap-1"
      >
        <TrashIcon className="w-3.5 h-3.5" />
        Delete
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Confirm Delete">
        <p className="text-sm text-ink/70 mb-6">
          Are you sure you want to delete <strong>{itemLabel}</strong>? This can&rsquo;t be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setOpen(false)}
            disabled={pending}
            className="text-xs tracking-[0.15em] uppercase font-medium px-5 py-2.5 border border-line hover:border-ink transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={pending}
            className="text-xs tracking-[0.15em] uppercase font-medium px-5 py-2.5 bg-red-600 text-white hover:bg-red-700 transition-colors disabled:opacity-50 inline-flex items-center gap-2"
          >
            {pending && <SpinnerIcon className="w-3.5 h-3.5" />}
            Delete
          </button>
        </div>
      </Modal>
    </>
  );
}
