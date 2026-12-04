"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { flashMessages, type FlashKey } from "@/lib/flash-messages";

export default function FlashToast() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const key = searchParams.get("success");

  useEffect(() => {
    if (!key || !Object.hasOwn(flashMessages, key)) return;

    toast.success(flashMessages[key as FlashKey], { id: key });
    router.replace(pathname, { scroll: false });
  }, [key, pathname, router]);

  return null;
}
