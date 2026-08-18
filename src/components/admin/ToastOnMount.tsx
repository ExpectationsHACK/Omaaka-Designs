"use client";

import { useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useToast } from "@/lib/toast-context";

export default function ToastOnMount({
  message,
  type = "success",
}: {
  message?: string;
  type?: "success" | "error" | "info";
}) {
  const { showToast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const fired = useRef(false);

  useEffect(() => {
    if (message && !fired.current) {
      fired.current = true;
      showToast(message, type);
      router.replace(pathname);
    }
  }, [message, type, showToast, router, pathname]);

  return null;
}
