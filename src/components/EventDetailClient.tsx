"use client"
import * as React from "react"
import { Event } from "@/types"
import { Calendar, MapPin, Users, Trash2, Edit } from "lucide-react"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import { useSearchParams } from "next/navigation"
import Link from "next/link"

export default function EventDetailClient({
  event,
  user,
  hasBooked
}: {
  event: Event,
  user: any,
  hasBooked: boolean
}) {
  const fallbackParams = useSearchParams()
  const error = fallbackParams.get("error")

  const isCreator = user?.id === event.creatorId
  const isFull = event.bookedSlots >= event.maxAttendees

  const handleDeleteClientSideWarning = (e: React.FormEvent) => {
    if (!confirm("Are you sure you want to delete this event?")) {
      e.preventDefault()
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {error && (
        <div className="w-full bg-red-100 text-red-700 p-4 text-sm rounded-2xl border border-red-200 font-medium">
          {error}
        </div>
      )}

      {event.imageUrl ? (
        <div className="w-full h-64 sm:h-96 rounded-2xl overflow-hidden relative shadow-lg">
          <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 sm:p-10">
            <span className="bg-brand-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm mb-4 inline-block">
              {event.category || "General"}
            </span>
          </div>
        </div>
      ) : (
        <div className="w-full h-48 sm:h-64 rounded-2xl bg-gradient-to-tr from-brand-900 to-brand-600 shadow-lg flex items-center justify-center relative">
          <Calendar className="w-24 h-24 text-white/20 absolute" />
          <span className="bg-white/20 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-sm absolute bottom-6 left-6">
            {event.category || "General"}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">{event.title}</h1>
            <p className="text-muted-foreground text-lg leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border space-y-6">
            <h3 className="font-semibold text-xl border-b pb-4">Event Details</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-brand-100 dark:bg-brand-900/50 rounded-lg text-brand-600 dark:text-brand-400">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-sm text-muted-foreground">Date and Time</p>
                  <p className="font-semibold">{format(new Date(event.date), "MMMM d, yyyy")}</p>
                  <p className="text-sm text-muted-foreground">{format(new Date(event.date), "h:mm a")}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-brand-100 dark:bg-brand-900/50 rounded-lg text-brand-600 dark:text-brand-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-sm text-muted-foreground">Location</p>
                  <p className="font-semibold">{event.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 bg-brand-100 dark:bg-brand-900/50 rounded-lg text-brand-600 dark:text-brand-400">
                  <Users className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <p className="font-medium text-sm text-muted-foreground">Availability</p>
                  <p className="font-semibold">{event.maxAttendees - event.bookedSlots} slots left</p>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden mt-2">
                    <div
                      className="h-full bg-brand-500 transition-all"
                      style={{ width: `${(event.bookedSlots / event.maxAttendees) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t">
              {isCreator ? (
                <div className="flex flex-col gap-3">
                  <Link href={`/events/${event.id}/edit`} className="w-full">
                    <Button variant="outline" className="w-full justify-center">
                      <Edit className="w-4 h-4 mr-2" /> Edit Event
                    </Button>
                  </Link>
                  <form action={`/api/events/${event.id}`} method="POST" onSubmit={handleDeleteClientSideWarning}>
                    <input type="hidden" name="_method" value="DELETE" />
                    <Button variant="destructive" className="w-full justify-center" type="submit">
                      <Trash2 className="w-4 h-4 mr-2" /> Delete Event
                    </Button>
                  </form>
                </div>
              ) : hasBooked ? (
                <div className="w-full p-3 text-center bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400 rounded-xl font-semibold border border-green-200 dark:border-green-900">
                  ✓ You have booked this event
                </div>
              ) : (
                <form action={user ? `/api/events/${event.id}/book` : "/login"} method={user ? "POST" : "GET"}>
                  <Button
                    className="w-full h-12 text-lg font-semibold rounded-xl"
                    disabled={isFull}
                    type="submit"
                  >
                    {isFull ? "Fully Booked" : "Book Now"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
