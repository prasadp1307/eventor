import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyJwt } from "@/lib/auth";
import { cookies } from "next/headers";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  let events = db.read().events;

  if (category && category !== "All") {
    events = events.filter((e) => e.category === category);
  }

  if (search) {
    events = events.filter((e) =>
      e.title.toLowerCase().includes(search.toLowerCase())
    );
  }

  return NextResponse.json(events);
}

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) return NextResponse.redirect(new URL("/login", req.url), 303);

    const user = await verifyJwt(token);
    if (!user) return NextResponse.redirect(new URL("/login", req.url), 303);

    let body: any;
    const contentType = req.headers.get("content-type") || "";
    
    if (contentType.includes("application/json")) {
      body = await req.json();
    } else {
      body = await req.formData();
    }

    const events = body.events || [body];
    const createdIds: string[] = [];

    const database = db.read();
    
    for (const eventData of events) {
      const date = eventData.date as string;
      const time = eventData.time as string;
      const datetime = new Date(`${date}T${time}`).toISOString();

      const newEvent = {
        id: "evt_" + Math.random().toString(36).substring(2, 9),
        title: eventData.title as string,
        description: eventData.description as string,
        location: eventData.location as string,
        date: datetime,
        maxAttendees: parseInt(eventData.maxAttendees as string, 10),
        category: (eventData.category as string) || "General",
        imageUrl: eventData.imageUrl as string || undefined,
        creatorId: user.id,
        bookedSlots: 0,
      };

      database.events.push(newEvent);
      createdIds.push(newEvent.id);
    }

    db.write(database);

    return NextResponse.redirect(new URL("/?success=Events created successfully!", req.url), 303);
  } catch (error: any) {
    console.error("API Error in POST /api/events:", error);
    return NextResponse.redirect(new URL("/events/create?error=" + encodeURIComponent("Failed to create event: " + error.message), req.url), 303);
  }
}
