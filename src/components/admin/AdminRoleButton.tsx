"use client";

import { useTransition } from "react";
import { useToast } from "@/lib/toast-context";
import { SpinnerIcon } from "@/components/icons";

export default function AdminRoleButton({
  action,
  label,
  successMessage,
}: {
  action: () => Promise<void>;
  label: string;
  successMessage: string;
}) {
  const [pending, startTransition] = useTransition();
  const { showToast } = useToast();

  const handleClick = () => {
    startTransition(async () => {
      try {
        await action();
        showToast(successMessage, "success");
      } catch (err) {
        showToast(err instanceof Error ? err.message : "Failed to update role.", "error");
      }
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      className="text-xs hover:underline inline-flex items-center gap-1.5 disabled:opacity-50"
    >
      {pending && <SpinnerIcon className="w-3.5 h-3.5" />}
      {label}
    </button>
  );
}
