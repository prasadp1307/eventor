import { db } from "@/lib/db";
import { cookies } from "next/headers";
import { verifyJwt } from "@/lib/auth";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Calendar, MapPin } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export default async function MyBookingsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">My Bookings</h1>
        <p className="text-muted-foreground text-lg">Manage your registered events.</p>
      </div>

      <Suspense fallback={<BookingsSkeleton />}>
        <MyBookingsDataFetcher />
      </Suspense>
    </div>
  );
}

async function MyBookingsDataFetcher() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) redirect("/login");
  const user = await verifyJwt(token);
  if (!user) redirect("/login");

  const database = db.read();
  const userBookings = database.bookings.filter((b) => b.userId === user.id);
  
  const bookingsWithEvents = userBookings.map((b) => {
    const event = database.events.find((e) => e.id === b.eventId);
    return { ...b, event };
  }).filter((b) => b.event);

  if (bookingsWithEvents.length === 0) {
    return (
      <div className="text-center py-24 bg-muted/20 rounded-2xl border border-dashed glass-panel">
        <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h3 className="text-2xl font-semibold mb-3">No bookings yet</h3>
        <p className="text-muted-foreground mb-6">You haven't booked any events. Discover what's happening around you.</p>
        <Link href="/">
          <Button size="lg" className="rounded-full">Browse Events</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {bookingsWithEvents.map(({ id, event, createdAt }) => (
        <Link href={`/events/${event!.id}`} key={id} className="group h-full">
          <Card className="h-full flex flex-col hover:border-brand-500/50 hover:shadow-xl transition-all duration-300 overflow-hidden">
            {event!.imageUrl ? (
              <div className="h-40 w-full overflow-hidden relative">
                <img 
                  src={event!.imageUrl} 
                  alt={event!.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ) : (
              <div className="h-40 w-full bg-gradient-to-br from-brand-800 to-brand-600" />
            )}
            
            <CardHeader className="pb-2">
              <div className="text-xs font-semibold text-brand-600 dark:text-brand-400 mb-1">
                Booked on {format(new Date(createdAt), "MMM d, yyyy")}
              </div>
              <CardTitle className="line-clamp-2 text-xl group-hover:text-brand-600 transition-colors">
                {event!.title}
              </CardTitle>
            </CardHeader>
            
            <CardContent className="flex-1 pb-4">
              <div className="flex flex-col space-y-2 mt-2">
                <div className="flex items-center text-sm font-medium text-foreground">
                  <Calendar className="w-4 h-4 mr-2 opacity-70 text-brand-600" />
                  {format(new Date(event!.date), "MMM d, yyyy • h:mm a")}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 mr-2 opacity-70" />
                  <span className="truncate">{event!.location}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}

function BookingsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="rounded-xl border bg-card p-4 space-y-4 shadow-sm animate-pulse glass-panel">
          <div className="h-40 bg-muted rounded-lg w-full"></div>
          <div className="space-y-2">
            <div className="h-6 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
          </div>
          <div className="pt-4 border-t border-border flex justify-between">
            <div className="h-4 bg-muted rounded w-1/4"></div>
            <div className="h-4 bg-muted rounded w-1/4"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
