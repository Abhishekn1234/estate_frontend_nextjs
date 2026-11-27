"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, CircleCheck, MessageCircle, UserRound, X } from "lucide-react";
import { inquiryApi } from "@/services/api";
import type { Inquiry } from "@/types/inquiry";
import PageHeading from "@/components/ui/PageHeading";
import FeedbackPanel from "@/components/ui/FeedbackPanel";
import { formatDate } from "@/lib/utils";
import { getApiErrorMessage } from "@/lib/errors";
import { toast } from "@/store/toastStore";

export default function InquiryDashboard() {
  const [tab, setTab] = useState<"mine" | "received">("mine");
  const [cursor, setCursor] = useState<string | null>(null);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [items, setItems] = useState<Inquiry[]>([]);
  const [loadedTab, setLoadedTab] = useState<"mine" | "received" | null>(null);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const loading = loadedTab !== tab;

  useEffect(() => {
    let active = true;
    const request = tab === "mine"
      ? inquiryApi.mine(12, cursor ?? undefined)
      : inquiryApi.received(12, cursor ?? undefined);
    request
      .then((result) => {
        if (!active) return;
        setItems((current) => cursor ? [...current, ...result.items] : result.items);
        setHasMore(result.pagination.hasMore);
        setNextCursor(result.pagination.nextCursor);
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        const message = getApiErrorMessage(requestError, "We couldn’t load your messages.");
        setError(message);
        toast.error("Messages unavailable", message);
      })
      .finally(() => active && setLoadedTab(tab));
    return () => { active = false; };
  }, [tab, cursor]);

  function changeTab(nextTab: "mine" | "received") {
    if (nextTab === tab) return;
    setError("");
    setItems([]);
    setCursor(null);
    setNextCursor(null);
    setHasMore(false);
    setLoadedTab(null);
    setTab(nextTab);
  }

  async function updateStatus(inquiry: Inquiry, status: "CONTACTED" | "CLOSED") {
    setUpdatingId(inquiry.id);
    try {
      const updated = await inquiryApi.updateReceivedStatus(inquiry.id, status);
      setItems((current) => current.map((item) =>
        item.id === inquiry.id ? { ...item, status: updated.status } : item,
      ));
      toast.success(
        status === "CONTACTED" ? "Inquiry marked as contacted" : "Inquiry closed",
      );
    } catch (requestError) {
      const message = getApiErrorMessage(
        requestError,
        "We couldn’t update this inquiry. Please try again.",
      );
      toast.error("Inquiry status not updated", message);
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <section className="mx-auto max-w-[1050px] px-4 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-14">
      <PageHeading eyebrow="Stay connected" title="Your conversations" description="Keep track of the places and people you’ve reached out to." />

      <div className="mt-7 grid w-full max-w-sm grid-cols-2 rounded-full border border-[#e2e8e1] bg-white p-1 sm:mt-8">
        <button onClick={() => changeTab("mine")} aria-pressed={tab === "mine"} className={`min-h-11 rounded-full px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${tab === "mine" ? "bg-[#145c45] text-white shadow-sm" : "text-[#637168] hover:text-[#145c45]"}`}>Sent by me</button>
        <button onClick={() => changeTab("received")} aria-pressed={tab === "received"} className={`min-h-11 rounded-full px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${tab === "received" ? "bg-[#145c45] text-white shadow-sm" : "text-[#637168] hover:text-[#145c45]"}`}>Received</button>
      </div>

      {loading && items.length === 0 ? (
        <FeedbackPanel variant="loading" title="Loading conversations..." className="mt-5 min-h-56 border-0 py-20" />
      ) : error && items.length === 0 ? (
        <FeedbackPanel variant="error" title="Your messages are unavailable" description={error} className="mt-5 py-8" />
      ) : items.length ? (
        <>
          <div className="mt-6 space-y-4">
            {items.map((inquiry) => (
            <article key={inquiry.id} className={`rounded-2xl border bg-white p-4 shadow-[0_12px_36px_-32px_rgba(27,65,48,0.35)] sm:rounded-[20px] sm:p-6 ${tab === "received" && inquiry.status === "PENDING" ? "border-[#c9ddcd]" : "border-[#e6ebe5]"}`}>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="min-w-0">
                  <Link href={`/properties/${inquiry.property.id}`} className="text-lg font-semibold text-[#244132] hover:text-[#145c45]">{inquiry.property.title}</Link>
                  <p className="mt-1 text-xs text-[#89948b]">{inquiry.property.city ? `${inquiry.property.city} · ` : ""}{formatDate(inquiry.createdAt)}</p>
                </div>
                <span className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] ${
                  inquiry.status === "PENDING"
                    ? "bg-[#fff4dc] text-[#8a6424]"
                    : inquiry.status === "CONTACTED"
                      ? "bg-[#edf5ee] text-[#39714e]"
                      : "bg-[#f0f1ef] text-[#69736c]"
                }`}>
                  {inquiry.status === "PENDING" && tab === "received" && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                  {inquiry.status.toLowerCase()}
                </span>
              </div>
              {tab === "received" && inquiry.buyer && <p className="mt-4 flex items-center gap-2 text-sm font-medium text-[#557061]"><UserRound size={15} /> From {inquiry.buyer.name} · {inquiry.buyer.email}</p>}
              <p className="mt-4 flex min-w-0 gap-2 rounded-xl bg-[#f7f9f6] p-3 text-sm leading-6 text-[#5e6d62] sm:p-4"><MessageCircle size={16} className="mt-1 shrink-0 text-[#659274]" /><span className="min-w-0 break-words">{inquiry.message}</span></p>
              {tab === "received" && inquiry.status !== "CLOSED" && (
                <div className="mt-4 flex flex-col gap-2 border-t border-[#edf0ec] pt-4 sm:flex-row sm:justify-end">
                  {inquiry.status === "PENDING" && (
                    <button
                      type="button"
                      onClick={() => updateStatus(inquiry, "CONTACTED")}
                      disabled={updatingId !== null}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#145c45] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f4937] disabled:cursor-wait disabled:opacity-60"
                    >
                      <Check size={16} />
                      {updatingId === inquiry.id ? "Updating..." : "Mark as contacted"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => updateStatus(inquiry, "CLOSED")}
                    disabled={updatingId !== null}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#dfe5df] bg-white px-4 py-2.5 text-sm font-semibold text-[#617066] transition hover:border-[#d3c7c3] hover:bg-[#faf7f5] disabled:cursor-wait disabled:opacity-60"
                  >
                    <X size={15} />
                    Close inquiry
                  </button>
                </div>
              )}
              {tab === "received" && inquiry.status === "CLOSED" && (
                <p className="mt-4 flex items-center gap-2 border-t border-[#edf0ec] pt-4 text-xs font-medium text-[#738078]">
                  <CircleCheck size={15} /> This inquiry is closed.
                </p>
              )}
              {tab === "mine" && <Link href={`/properties/${inquiry.property.id}`} className="mt-4 inline-flex text-xs font-bold text-[#145c45]">View property →</Link>}
            </article>
            ))}
          </div>
          {error && <FeedbackPanel variant="error" title="Could not load more conversations" description={error} className="mt-5 py-6" />}
          {hasMore && nextCursor && (
            <div className="mt-8 text-center">
              <button
                onClick={() => { setError(""); setLoadedTab(null); setCursor(nextCursor); }}
                disabled={loading}
                className="rounded-full border border-[#ccdbcf] bg-white px-6 py-3 text-sm font-semibold text-[#245b40] hover:bg-[#edf4ee] disabled:opacity-60"
              >
                {loading ? "Loading..." : "Load more conversations"}
              </button>
            </div>
          )}
        </>
      ) : (
        <FeedbackPanel
          className="mt-6"
          icon={<MessageCircle size={27} />}
          title={tab === "mine" ? "No messages sent yet" : "No messages received yet"}
          description={tab === "mine" ? "Found a place you love? Start a conversation with its owner." : "Owner inquiries about your listings will show up here."}
          action={tab === "mine" ? <Link href="/properties" className="inline-flex rounded-full bg-[#145c45] px-5 py-3 text-sm font-semibold text-white">Explore homes</Link> : undefined}
        />
      )}
    </section>
  );
}
