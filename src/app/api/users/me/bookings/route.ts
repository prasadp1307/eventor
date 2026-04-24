import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyJwt } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const user = await verifyJwt(token);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const database = db.read();
    const userBookings = database.bookings.filter((b) => b.userId === user.id);
    
    // Join with event details
    const bookingsWithEvents = userBookings.map((b) => {
      const event = database.events.find((e) => e.id === b.eventId);
      return { ...b, event };
    }).filter(b => b.event); // Ensure event still exists

    return NextResponse.json(bookingsWithEvents);
  } catch {
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
