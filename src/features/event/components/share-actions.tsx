"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getWhatsAppShareUrl } from "@/lib/format";

type ShareActionsProps = {
  eventName: string;
};

export function ShareActions({ eventName }: ShareActionsProps) {
  const [feedback, setFeedback] = useState("");

  function getEventUrl() {
    return window.location.href;
  }

  async function handleShare() {
    const eventUrl = getEventUrl();

    if (!eventUrl) {
      return;
    }

    setFeedback("");

    if (navigator.share) {
      try {
        await navigator.share({
          title: eventName,
          text: "Vamos escolher a melhor data!",
          url: eventUrl,
        });
        return;
      } catch {
        setFeedback("Compartilhamento cancelado.");
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(eventUrl);
      setFeedback("Link copiado.");
    } catch {
      setFeedback("Nao foi possivel copiar o link automaticamente.");
    }
  }

  function handleWhatsAppShare() {
    const eventUrl = getEventUrl();

    if (!eventUrl) {
      return;
    }

    window.open(getWhatsAppShareUrl(eventUrl), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1" variant="secondary" onClick={handleShare}>
          Compartilhar
        </Button>
        <button
          type="button"
          onClick={handleWhatsAppShare}
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-2xl bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500 cursor-pointer disabled:cursor-not-allowed disabled:bg-emerald-400"
        >
          Enviar no WhatsApp
        </button>
      </div>
      {feedback ? <p className="text-sm text-stone-500">{feedback}</p> : null}
    </div>
  );
}