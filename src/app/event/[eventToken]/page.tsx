"use client";

import { useParams } from "next/navigation";
import { EventPageClient } from "@/features/event/event-page-client";

export default function EventPage() {
  const params = useParams<{ eventToken: string }>();

  return <EventPageClient key={params.eventToken} eventToken={params.eventToken} />;
}