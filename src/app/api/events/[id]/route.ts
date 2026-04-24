import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyJwt } from "@/lib/auth";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = db.read().events.find((e) => e.id === id);
  if (!event) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(event);
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    
    // We are spoofing PUT/DELETE via a POST _method payload since HTML forms only do GET/POST
    const formData = await req.formData();
    const method = formData.get("_method") as string;
    
    const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];
    if (!token) return NextResponse.redirect(new URL("/login", req.url), 303);

    const user = await verifyJwt(token);
    if (!user) return NextResponse.redirect(new URL("/login", req.url), 303);

    const database = db.read();
    
    if (method === "DELETE") {
      const event = database.events.find((e) => e.id === id);
      if (!event) return NextResponse.redirect(new URL("/?error=NotFound", req.url), 303);
      if (event.creatorId !== user.id) return NextResponse.redirect(new URL(`/events/${id}?error=Forbidden`, req.url), 303);

      database.events = database.events.filter((e) => e.id !== id);
      database.bookings = database.bookings.filter((b) => b.eventId !== id);
      db.write(database);
      return NextResponse.redirect(new URL("/", req.url), 303);
    } 
    
    if (method === "PUT") {
      const index = database.events.findIndex((e) => e.id === id);
      if (index === -1) return NextResponse.redirect(new URL("/?error=NotFound", req.url), 303);
      if (database.events[index].creatorId !== user.id) return NextResponse.redirect(new URL(`/events/${id}?error=Forbidden`, req.url), 303);

      const date = formData.get("date") as string;
      const time = formData.get("time") as string;
      const datetime = new Date(`${date}T${time}`).toISOString();

      database.events[index] = {
        ...database.events[index],
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        location: formData.get("location") as string,
        date: datetime,
        maxAttendees: parseInt(formData.get("maxAttendees") as string, 10),
        category: (formData.get("category") as string) || "General",
        imageUrl: formData.get("imageUrl") as string || undefined,
      };

      db.write(database);
      return NextResponse.redirect(new URL(`/events/${id}`, req.url), 303);
    }

    return NextResponse.redirect(new URL(`/events/${id}?error=InvalidMethod`, req.url), 303);
  } catch {
    return NextResponse.redirect(new URL("/?error=ServerError", req.url), 303);
  }
}
