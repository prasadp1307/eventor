"use client"
import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Event } from "@/types"

export default function EditEventClient({ event }: { event: Event }) {
  const router = useRouter()
  const fallbackParams = useSearchParams()
  const error = fallbackParams.get("error")
  const [isLoading, setIsLoading] = React.useState(false)
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, boolean>>({})

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const formData = new FormData(e.currentTarget)
    const newErrors: Record<string, boolean> = {}
    let hasError = false

    const requiredFields = ['title', 'description', 'date', 'time', 'location', 'maxAttendees']
    requiredFields.forEach(field => {
      const value = formData.get(field)
      if (!value || String(value).trim() === '') {
        newErrors[field] = true
        hasError = true
      }
    })

    if (hasError) {
      e.preventDefault()
      setFieldErrors(newErrors)
      setIsLoading(false)
      return
    }

    e.preventDefault()
    setFieldErrors({})
    setIsLoading(true)

    const form = e.currentTarget
    try {
      const response = await fetch(form.action, {
        method: form.method, // usually POST because method="POST"
        body: formData,
        redirect: 'follow'
      })
      if (response.redirected) {
        const redirectUrl = new URL(response.url)
        router.push(redirectUrl.pathname + redirectUrl.search)
      } else {
        router.refresh()
      }
    } catch (err) {
      console.error("Form submission error:", err)
      setIsLoading(false)
    }
  }

  // Split the stored ISO datetime back into date and time for the generic HTML inputs
  const d = new Date(event.date)
  const defaultDate = d.toISOString().split("T")[0]
  const defaultTime = d.toTimeString().split(" ")[0].slice(0, 5)

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card className="glass-panel border-0 shadow-xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl font-bold tracking-tight">Edit Event</CardTitle>
          <CardDescription className="text-base">Modify details for {event.title}.</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="mb-6 bg-red-100 text-red-700 p-3 text-sm rounded border border-red-200">
              {error}
            </div>
          )}
          <form action={`/api/events/${event.id}`} method="POST" className="space-y-6" noValidate onSubmit={handleSubmit}>
            <input type="hidden" name="_method" value="PUT" />
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Event Title</label>
              <Input name="title" defaultValue={event.title} className={fieldErrors.title ? "border-red-500 focus-visible:ring-red-500" : ""} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <textarea 
                name="description"
                defaultValue={event.description}
                className={`flex min-h-[120px] w-full rounded-xl border bg-transparent px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 glass-panel ${
                  fieldErrors.description
                    ? "border-red-500 focus-visible:ring-red-500"
                    : "border-input focus-visible:ring-brand-500"
                }`}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Date</label>
                <Input name="date" type="date" defaultValue={defaultDate} className={fieldErrors.date ? "border-red-500 focus-visible:ring-red-500" : ""} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Time</label>
                <Input name="time" type="time" defaultValue={defaultTime} className={fieldErrors.time ? "border-red-500 focus-visible:ring-red-500" : ""} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Input name="location" defaultValue={event.location} className={fieldErrors.location ? "border-red-500 focus-visible:ring-red-500" : ""} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Max Attendees</label>
                <Input name="maxAttendees" type="number" min={event.bookedSlots || 1} defaultValue={event.maxAttendees} className={fieldErrors.maxAttendees ? "border-red-500 focus-visible:ring-red-500" : ""} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <Input name="category" defaultValue={event.category} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Image URL (Optional)</label>
                <Input name="imageUrl" type="url" defaultValue={event.imageUrl} />
              </div>
            </div>

            <div className="pt-4 flex items-center justify-end border-t border-border/50">
              <Button type="button" variant="ghost" onClick={() => router.back()} className="mr-4">
                Cancel
              </Button>
              <Button type="submit" className="min-w-32" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <svg className="mr-2 h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
