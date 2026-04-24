import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyJwt } from "@/lib/auth";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
    if (!token) return NextResponse.redirect(new URL("/login", req.url), 303);

    const user = await verifyJwt(token);
    if (!user) return NextResponse.redirect(new URL("/login", req.url), 303);

    const database = db.read();
    const eventIndex = database.events.findIndex((e) => e.id === id);

    if (eventIndex === -1) return NextResponse.redirect(new URL("/?error=EventNotFound", req.url), 303);

    const event = database.events[eventIndex];

    if (event.bookedSlots >= event.maxAttendees) {
      return NextResponse.redirect(new URL(`/events/${id}?error=EventFull`, req.url), 303);
    }

    const alreadyBooked = database.bookings.some((b) => b.eventId === id && b.userId === user.id);
    if (alreadyBooked) {
      return NextResponse.redirect(new URL(`/events/${id}?error=AlreadyBooked`, req.url), 303);
    }

    const newBooking = {
      id: "bkg_" + Math.random().toString(36).substring(2, 9),
      eventId: id,
      userId: user.id as string,
      createdAt: new Date().toISOString(),
    };

    database.events[eventIndex].bookedSlots += 1;
    database.bookings.push(newBooking);
    db.write(database);

    return NextResponse.redirect(new URL(`/my-bookings`, req.url), 303);
  } catch {
    return NextResponse.redirect(new URL(`/events/${id}?error=ServerError`, req.url), 303);
  }
}
