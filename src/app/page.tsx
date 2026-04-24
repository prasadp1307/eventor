"use client"
import * as React from "react"
import { useSearchParams } from "next/navigation"
import { Event } from "@/types"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Calendar, MapPin, Search, Users, Clock, Ticket } from "lucide-react"
import { format } from "date-fns"
import Link from "next/link"
import { useAuthStore } from "@/store/useAuthStore"

export default function DashboardPage() {
  const { user } = useAuthStore()
  const searchParams = useSearchParams()
  const success = searchParams.get("success")
  const [search, setSearch] = React.useState("")
  const [category, setCategory] = React.useState("All")
  const [events, setEvents] = React.useState<Event[]>([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    fetch("/api/events")
      .then(res => res.json())
      .then(data => {
        setEvents(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [success])

  const categories = ["All", ...Array.from(new Set(events.map(e => e.category).filter(Boolean)))]

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase()) ||
                          event.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === "All" || event.category === category
    return matchesSearch && matchesCategory
  })

  const totalEvents = events.length
  const totalAttendees = events.reduce((sum, e) => sum + e.bookedSlots, 0)
  const totalCapacity = events.reduce((sum, e) => sum + e.maxAttendees, 0)
  const upcomingEvents = events.filter(e => new Date(e.date) > new Date()).length

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/3"></div>
          <div className="grid grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {success && (
        <div className="mb-6 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 p-4 rounded-lg border border-green-200 dark:border-green-800">
          {success}
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">
          {user ? `Welcome back, ${user.name}!` : "Welcome to EventoRRr"}
        </h1>
        <p className="text-muted-foreground">Discover and book amazing events near you</p>
      </div>

      {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="glass-panel">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-brand-100 dark:bg-brand-900/50 flex items-center justify-center">
              <Calendar className="h-6 w-6 text-brand-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalEvents}</p>
              <p className="text-xs text-muted-foreground">Total Events</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalAttendees}</p>
              <p className="text-xs text-muted-foreground">Booked Slots</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
              <Ticket className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalCapacity}</p>
              <p className="text-xs text-muted-foreground">Total Capacity</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{upcomingEvents}</p>
              <p className="text-xs text-muted-foreground">Upcoming</p>
            </div>
          </CardContent>
        </Card>
      </div> */}

      <div className="flex flex-col sm:flex-row gap-4 mb-8 bg-card/50 p-4 rounded-xl border glass-panel">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search events..."
            className="pl-9 bg-background/50"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {categories.map(c => (
            <Button
              key={c as string}
              variant={category === c ? "default" : "outline"}
              onClick={() => setCategory(c as string)}
              className="rounded-full whitespace-nowrap"
            >
              {c as string}
            </Button>
          ))}
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 rounded-xl border border-dashed">
          <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-semibold mb-2">No events found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map(event => (
            <Link href={`/events/${event.id}`} key={event.id} className="group">
              <Card className="h-full flex flex-col hover:border-brand-500/50 hover:shadow-xl transition-all duration-300 overflow-hidden">
                {event.imageUrl ? (
                  <div className="h-48 w-full overflow-hidden relative">
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                      {event.category || "General"}
                    </div>
                  </div>
                ) : (
                  <div className="h-48 w-full bg-gradient-to-br from-brand-100 to-brand-50 dark:from-brand-900/50 dark:to-background border-b" />
                )}

                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="line-clamp-2 text-xl group-hover:text-brand-600 transition-colors">
                      {event.title}
                    </CardTitle>
                  </div>
                  <div className="flex items-center text-sm text-brand-600 dark:text-brand-400 font-medium pb-1">
                    <Calendar className="w-4 h-4 mr-1.5" />
                    {format(new Date(event.date), "MMM d, yyyy • h:mm a")}
                  </div>
                </CardHeader>

                <CardContent className="flex-1 pb-4">
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {event.description}
                  </p>
                  <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <MapPin className="w-4 h-4 mr-2 opacity-70" />
                    <span className="truncate">{event.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Users className="w-4 h-4 mr-2 opacity-70" />
                    <span>{event.bookedSlots} / {event.maxAttendees} attendees</span>
                  </div>
                </CardContent>

                <CardFooter className="pt-0 relative">
                  {event.bookedSlots >= event.maxAttendees ? (
                    <div className="w-full text-center py-2 bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400 font-medium rounded-lg text-sm border border-red-100 dark:border-red-900/50">
                      Fully Booked
                    </div>
                  ) : (
                    <div className="w-full">
                      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden mb-3">
                        <div
                          className="h-full bg-brand-500 transition-all"
                          style={{ width: `${(event.bookedSlots / event.maxAttendees) * 100}%` }}
                        />
                      </div>
                      <Button className="w-full group-hover:bg-brand-600 rounded-lg" variant="outline">
                        View Details
                      </Button>
                    </div>
                  )}
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}