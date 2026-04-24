import { db } from "@/lib/db";
import { notFound, redirect } from "next/navigation";
import { cookies } from "next/headers";
import { verifyJwt } from "@/lib/auth";
import EditEventClient from "@/components/EditEventClient";
import { Suspense } from "react";
import type { Event } from "@/types";

export const dynamic = "force-dynamic";

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = db.read().events.find((e) => e.id === id);

  if (!event) notFound();

  return (
    <Suspense fallback={<EditEventSkeleton />}>
      <EditEventDataFetcher event={event} />
    </Suspense>
  );
}

async function EditEventDataFetcher({ event }: { event: Event }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) redirect("/login");

  const user = await verifyJwt(token);
  if (!user || user.id !== event.creatorId) redirect("/");

  return <EditEventClient event={event} />;
}

function EditEventSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="animate-pulse space-y-6">
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-24" />
          <div className="h-10 bg-muted rounded w-full" />
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-24" />
          <div className="h-32 bg-muted rounded w-full" />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded w-16" />
            <div className="h-10 bg-muted rounded w-full" />
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded w-16" />
            <div className="h-10 bg-muted rounded w-full" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded w-20" />
            <div className="h-10 bg-muted rounded w-full" />
          </div>
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded w-24" />
            <div className="h-10 bg-muted rounded w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
