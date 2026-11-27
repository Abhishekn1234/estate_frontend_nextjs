"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Check, Heart, Send, ShieldCheck } from "lucide-react";
import axios from "axios";
import { authApi, inquiryApi, savedPropertyApi } from "@/services/api";
import { getApiErrorMessage } from "@/lib/errors";
import { useAuthStore } from "@/store/authStore";
import { toast } from "@/store/toastStore";

export default function ListingActions({
  propertyId,
  ownerId,
}: {
  propertyId: string;
  ownerId?: string;
}) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [profileError, setProfileError] = useState<{
    accessToken: string;
    message: string;
  } | null>(null);
  const [savedStatus, setSavedStatus] = useState<{
    propertyId: string;
    accessToken: string;
    saved: boolean;
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const accessToken = useAuthStore((state) => state.accessToken);
  const authReady = useAuthStore((state) => state.isReady);
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const isOwner = Boolean(user && (!ownerId || user.id === ownerId));
  const profileUnavailable = Boolean(
    accessToken &&
    !user &&
    profileError?.accessToken === accessToken,
  );
  const checkingOwner = Boolean(
    !authReady || Boolean(accessToken && !user && !profileUnavailable),
  );
  const statusMatchesCurrentProperty = Boolean(
    accessToken &&
    savedStatus?.accessToken === accessToken &&
    savedStatus.propertyId === propertyId,
  );
  const saved = statusMatchesCurrentProperty && savedStatus?.saved === true;
  const checkingSaved = Boolean(
    authReady && accessToken && !statusMatchesCurrentProperty,
  );

  useEffect(() => {
    let active = true;

    if (!authReady || !accessToken || user) return () => { active = false; };

    authApi.currentUser()
      .then((currentUser) => {
        if (active) {
          setUser(currentUser);
          setProfileError(null);
        }
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        const errorMessage = getApiErrorMessage(
          requestError,
          "We couldn’t verify your account. Try refreshing this page.",
        );
        setProfileError({ accessToken, message: errorMessage });
        toast.error("Couldn’t verify listing actions", errorMessage);
      });

    return () => { active = false; };
  }, [accessToken, authReady, setUser, user]);

  useEffect(() => {
    let active = true;

    if (!authReady || !accessToken || !user || isOwner) {
      return () => { active = false; };
    }

    savedPropertyApi.status(propertyId)
      .then(({ saved: isSaved }) => {
        if (active) {
          setSavedStatus({ propertyId, accessToken, saved: isSaved });
        }
      })
      .catch((requestError: unknown) => {
        if (active) {
          setSavedStatus({ propertyId, accessToken, saved: false });
          toast.error(
            "Couldn’t check saved status",
            getApiErrorMessage(requestError, "Try again before saving this property."),
          );
        }
      });

    return () => { active = false; };
  }, [accessToken, authReady, isOwner, propertyId, user]);

  function requireAuth() {
    if (!useAuthStore.getState().accessToken) {
      router.push(`/login?redirect=${encodeURIComponent(`/properties/${propertyId}`)}`);
      return false;
    }
    return true;
  }

  async function saveProperty() {
    const token = useAuthStore.getState().accessToken;
    if (!requireAuth() || !token) return;
    if (useAuthStore.getState().user?.id === ownerId) return;
    if (saved || saving || checkingSaved) return;
    setSaving(true);
    try {
      await savedPropertyApi.save(propertyId);
      setSavedStatus({ propertyId, accessToken: token, saved: true });
      toast.success("Property saved", "You can find it in your saved homes.");
    } catch (requestError) {
      if (axios.isAxiosError(requestError) && requestError.response?.status === 409) {
        setSavedStatus({ propertyId, accessToken: token, saved: true });
        toast.success("Property already saved", "You can find it in your saved homes.");
        return;
      }
      toast.error("Couldn’t save this property", getApiErrorMessage(requestError, "Please try again."));
    } finally {
      setSaving(false);
    }
  }

  async function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!requireAuth()) return;
    if (useAuthStore.getState().user?.id === ownerId) return;
    setLoading(true);
    try {
      await inquiryApi.create(propertyId, message.trim());
      toast.success("Inquiry sent", "Your message has been sent to the property owner.");
      setMessage("");
    } catch (requestError) {
      toast.error("Couldn’t send your inquiry", getApiErrorMessage(requestError, "Please try again."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      {isOwner ? (
        <div className="rounded-2xl border border-[#d6e5d8] bg-[#f2f8f2] p-4 sm:rounded-[20px] sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e1efe3] text-[#37714c]">
              <ShieldCheck size={19} />
            </span>
            <div className="min-w-0">
              <h2 className="font-semibold text-[#294936]">Your property listing</h2>
              <p className="mt-1 text-sm leading-6 text-[#718078]">
                You can’t save or send an inquiry about your own property. Manage your listing from the owner controls.
              </p>
            </div>
          </div>
          <Link
            href="/my-properties"
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[#cbdccd] bg-white px-4 py-2.5 text-sm font-semibold text-[#315941] transition hover:bg-[#edf5ee] sm:w-auto"
          >
            Go to my listings
          </Link>
        </div>
      ) : checkingOwner ? (
        <div role="status" className="rounded-2xl border border-[#e5ebe4] bg-white p-4 text-sm text-[#68786d] sm:rounded-[20px] sm:p-5">
          Checking your account before enabling listing actions...
        </div>
      ) : profileUnavailable ? (
        <div role="alert" className="rounded-2xl border border-[#f1d5ca] bg-[#fff5f0] p-4 text-sm text-[#8d4b37] sm:rounded-[20px] sm:p-5">
          {profileError?.message}
        </div>
      ) : (
        <>
      <button
        type="button"
        onClick={saveProperty}
        disabled={saved || saving || checkingSaved || checkingOwner || !authReady}
        aria-pressed={saved}
        className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c8669] disabled:cursor-not-allowed ${
          saved
            ? "border-[#b9d8c2] bg-[#edf7ef] text-[#286344]"
            : "border-[#d5e0d6] bg-white text-[#315941] hover:border-[#9fc2a9] hover:bg-[#f1f6f1] disabled:opacity-70"
        }`}
      >
        {saved ? <Check size={18} /> : <Heart size={17} />}
        {checkingSaved ? "Checking saved status..." : saving ? "Saving..." : saved ? "Saved to your homes" : "Save this place"}
      </button>
      {saved && (
        <p className="mt-2 text-center text-xs text-[#688071]">
          This property is already in your saved homes.
        </p>
      )}
      <form onSubmit={sendInquiry} className="rounded-2xl border border-[#e5ebe4] bg-white p-4 sm:rounded-[20px] sm:p-5">
        <h2 className="font-semibold text-[#20372b]">Ask about this home</h2>
        <p className="mt-1 text-xs leading-5 text-[#859087]">Send the owner a note to start a conversation.</p>
        <textarea required minLength={10} maxLength={1000} value={message} onChange={(event) => setMessage(event.target.value)} rows={4} className="form-input mt-4 h-auto resize-y py-3 leading-6" placeholder="Hi, I’m interested in this property. Could you share a little more?" />
        <button disabled={loading} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#145c45] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0f4937] disabled:opacity-60">
          <Send size={15} /> {loading ? "Sending..." : "Send inquiry"}
        </button>
        <p className="mt-3 text-center text-[11px] leading-5 text-[#9aa39b]">Duplicate messages are prevented. Up to 5 inquiries per hour.</p>
      </form>
        </>
      )}
    </div>
  );
}
