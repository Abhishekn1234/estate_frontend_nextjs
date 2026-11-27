"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { refreshAccessToken } from "@/lib/api";
import { clearSessionHint, hasSessionHint } from "@/lib/sessionHint";
import { useAuthStore } from "@/store/authStore";

export default function AuthBootstrap() {
  const router = useRouter();

  useEffect(() => {
    const handleExpiredSession = () => router.replace("/login");
    window.addEventListener("estatehub:auth-expired", handleExpiredSession);
    return () => window.removeEventListener("estatehub:auth-expired", handleExpiredSession);
  }, [router]);

  useEffect(() => {
    let active = true;
    const { accessToken, setAuth, setReady } = useAuthStore.getState();

    if (accessToken) {
      setReady();
      return;
    }

    if (!hasSessionHint()) {
      setReady();
      return;
    }

    refreshAccessToken()
      .then((accessToken) => {
        if (active) setAuth(accessToken);
      })
      .catch(() => {
        if (active) {
          clearSessionHint();
          useAuthStore.getState().clearAuth();
          setReady();
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return null;
}
