import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import EventDetailClient from "@/components/EventDetailClient";
import { cookies } from "next/headers";
import { verifyJwt } from "@/lib/auth";
import { Suspense } from "react";
import type { Event, User } from "@/types";

export const dynamic = "force-dynamic";

export default async function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = db.read().events.find((e) => e.id === id);

  if (!event) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Suspense fallback={<EventDetailSkeleton />}>
        <EventDetailDataFetcher event={event} />
      </Suspense>
    </div>
  );
}

async function EventDetailDataFetcher({ event }: { event: Event }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  let user: User | null = null;
  let hasBooked = false;

  if (token) {
    const verifiedUser = await verifyJwt(token);
    if (verifiedUser) {
      user = verifiedUser as User;
      hasBooked = db.read().bookings.some((b) => b.eventId === event.id && b.userId === verifiedUser.id);
    }
  }

  return <EventDetailClient event={event} user={user} hasBooked={hasBooked} />;
}

function EventDetailSkeleton() {
  return (
    <div className="animate-pulse space-y-8">
      <div className="h-96 bg-muted rounded-xl w-full" />
      <div className="space-y-4">
        <div className="h-10 bg-muted rounded w-2/3" />
        <div className="h-6 bg-muted rounded w-1/3" />
        <div className="h-6 bg-muted rounded w-1/4" />
      </div>
      <div className="space-y-2">
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-full" />
        <div className="h-4 bg-muted rounded w-3/4" />
      </div>
    </div>
  );
}
