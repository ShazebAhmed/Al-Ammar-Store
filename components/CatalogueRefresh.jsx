"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// A shop tab may stay open while the owner changes products in the admin app.
export default function CatalogueRefresh() {
  const router = useRouter();
  useEffect(() => {
    function refreshWhenVisible() {
      if (document.visibilityState === "visible") router.refresh();
    }
    document.addEventListener("visibilitychange", refreshWhenVisible);
    return () =>
      document.removeEventListener("visibilitychange", refreshWhenVisible);
  }, [router]);
  return null;
}
