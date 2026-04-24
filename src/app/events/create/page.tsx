// "use client"
// import * as React from "react"
// import { useRouter, useSearchParams } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import Loading from "@/app/loading"

// type FieldErrors = {
//   title?: boolean
//   description?: boolean
//   date?: boolean
//   time?: boolean
//   location?: boolean
//   maxAttendees?: boolean
// }

// export default function CreateEventPage() {
//   const router = useRouter()
//   const searchParams = useSearchParams()
//   const error = searchParams.get("error")

//   const [isLoading, setIsLoading] = React.useState(false)

//   // multiple forms state
//   const [forms, setForms] = React.useState([{ id: crypto.randomUUID() }])

//   // errors per form index
//   const [formErrors, setFormErrors] = React.useState<Record<number, FieldErrors>>({})

//   // ➕ Add new form
//   const addNewForm = () => {
//     setForms(prev => [...prev, { id: crypto.randomUUID() }])
//   }

//   // ❌ Remove form
//   const removeForm = (index: string) => {
//     const updated = forms.filter((item, i) => item.id !== index)
//     setForms(updated)

//     // remove errors also
//     const updatedErrors = { ...formErrors }
//     delete updatedErrors[index]
//     setFormErrors(updatedErrors)
//   }

//   // ✅ Handle submit per form
//   const handleSubmit = async (
//     e: React.FormEvent<HTMLFormElement>,
//     index: number
//   ) => {
//     e.preventDefault()
//     setIsLoading(true)

//     const formData = new FormData(e.currentTarget)

//     const requiredFields = [
//       "title",
//       "description",
//       "date",
//       "time",
//       "location",
//       "maxAttendees",
//     ]

//     let hasError = false
//     const newErrors: FieldErrors = {}

//     requiredFields.forEach(field => {
//       const value = formData.get(field)
//       if (!value || String(value).trim() === "") {
//         newErrors[field as keyof FieldErrors] = true
//         hasError = true
//       }
//     })

//     if (hasError) {
//       setFormErrors(prev => ({ ...prev, [index]: newErrors }))
//       setIsLoading(false)
//       return
//     }

//     // clear errors
//     setFormErrors(prev => ({ ...prev, [index]: {} }))

//     try {
//       const response = await fetch("/api/events", {
//         method: "POST",
//         body: formData,
//       })

//       if (response.redirected) {
//         const redirectUrl = new URL(response.url)
//         router.push(redirectUrl.pathname + redirectUrl.search)
//       } else {
//         router.refresh()
//       }
//     } catch (err) {
//       console.error("Submission error:", err)
//     } finally {
//       setIsLoading(false)
//     }
//   }

//   return (
//     <>
//       {isLoading && <Loading />}

//       <div className="container mx-auto px-4 py-8 max-w-3xl">
//         <Card className="glass-panel border-0 shadow-xl">
//           <CardHeader>
//             <CardTitle className="text-3xl font-bold">
//               Create Events
//             </CardTitle>
//             <CardDescription>
//               Add multiple events easily
//             </CardDescription>
//           </CardHeader>

//           <CardContent>
//             {error && (
//               <div className="mb-6 bg-red-100 text-red-700 p-3 rounded">
//                 {error}
//               </div>
//             )}

//             {forms.map((item, index) => {
//               const errors = formErrors[index] || {}

//               return (
//                 <form
//                   key={item.id}
//                   onSubmit={(e) => handleSubmit(e, index)}
//                   className="space-y-6 mb-10 border-b pb-6"
//                 >
//                   <div className="flex justify-between items-center">
//                     <h2 className="text-lg font-semibold">
//                       Event {index + 1}
//                     </h2>

//                     {forms.length > 1 && (
//                       <Button
//                         type="button"
//                         variant="destructive"
//                         onClick={() => removeForm(item.id)}
//                       >
//                         Delete
//                       </Button>
//                     )}
//                   </div>

                 
//                   <div>
//                     <label>Event Title</label>
//                     <Input
//                       name="title"
//                       className={errors.title ? "!border-red-500" : ""}
//                     />
//                   </div>

                 
//                   <div>
//                     <label>Description</label>
//                     <textarea
//                       name="description"
//                       className={`w-full border rounded p-2 ${
//                         errors.description ? "border-red-500" : ""
//                       }`}
//                     />
//                   </div>

                
//                   <div className="grid grid-cols-2 gap-4">
//                     <Input
//                       name="date"
//                       type="date"
//                       className={errors.date ? "!border-red-500" : ""}
//                     />
//                     <Input
//                       name="time"
//                       type="time"
//                       className={errors.time ? "!border-red-500" : ""}
//                     />
//                   </div>

                
//                   <div className="grid grid-cols-2 gap-4">
//                     <Input
//                       name="location"
//                       placeholder="Location"
//                       className={errors.location ? "!border-red-500" : ""}
//                     />
//                     <Input
//                       name="maxAttendees"
//                       type="number"
//                       placeholder="Max Attendees"
//                       className={
//                         errors.maxAttendees ? "!border-red-500" : ""
//                       }
//                     />
//                   </div>

                
//                   <div className="grid grid-cols-2 gap-4">
//                     <Input name="category" placeholder="Category" />
//                     <Input name="imageUrl" placeholder="Image URL" />
//                   </div>

//                   <div className="flex justify-end">
//                     <Button type="submit" disabled={isLoading}>
//                       {isLoading ? "Creating..." : "LOCK Event"}
//                     </Button>
//                   </div>
//                 </form>
//               )
//             })}

           
//             <div className="flex justify-center mt-4">
//               <Button type="button" onClick={addNewForm}>
//                 + Add Another Event
//               </Button>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </>
//   )
// }






// "use client"
// import * as React from "react"
// import { useRouter, useSearchParams } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import Loading from "@/app/loading"

// type FieldErrors = {
//   title?: boolean
//   description?: boolean
//   date?: boolean
//   time?: boolean
//   location?: boolean
//   maxAttendees?: boolean
// }

// export default function CreateEventPage() {
//   const router = useRouter()
//   const searchParams = useSearchParams()
//   const error = searchParams.get("error")

//   const [forms, setForms] = React.useState([{ id: crypto.randomUUID() }])

//   const [formErrors, setFormErrors] = React.useState<Record<string, FieldErrors>>({})
//   const [loadingMap, setLoadingMap] = React.useState<Record<string, boolean>>({})

  
//   const addNewForm = () => {
//     setForms(prev => [...prev, { id: crypto.randomUUID() }])
//   }

  
//   const removeForm = (id: string) => {
//     setForms(prev => prev.filter(f => f.id !== id))

//     setFormErrors(prev => {
//       const updated = { ...prev }
//       delete updated[id]
//       return updated
//     })

//     setLoadingMap(prev => {
//       const updated = { ...prev }
//       delete updated[id]
//       return updated
//     })
//   }

//   // ✅ Submit ONLY clicked form
//   const handleSubmit = async (
//     e: React.FormEvent<HTMLFormElement>,
//     id: string
//   ) => {
//     e.preventDefault()

//     const form = e.currentTarget


//     const payload = {
//       title: (form.elements.namedItem("title") as HTMLInputElement)?.value,
//       description: (form.elements.namedItem("description") as HTMLTextAreaElement)?.value,
//       date: (form.elements.namedItem("date") as HTMLInputElement)?.value,
//       time: (form.elements.namedItem("time") as HTMLInputElement)?.value,
//       location: (form.elements.namedItem("location") as HTMLInputElement)?.value,
//       maxAttendees: (form.elements.namedItem("maxAttendees") as HTMLInputElement)?.value,
//       category: (form.elements.namedItem("category") as HTMLInputElement)?.value,
//       imageUrl: (form.elements.namedItem("imageUrl") as HTMLInputElement)?.value,
//     }

//     // Validation
//     const newErrors: FieldErrors = {}
//     let hasError = false

//     Object.entries(payload).forEach(([key, value]) => {
//       if (
//         ["title", "description", "date", "time", "location", "maxAttendees"].includes(key) &&
//         (!value || String(value).trim() === "")
//       ) {
//         newErrors[key as keyof FieldErrors] = true
//         hasError = true
//       }
//     })

//     if (hasError) {
//       setFormErrors(prev => ({ ...prev, [id]: newErrors }))
//       return
//     }

//     setFormErrors(prev => ({ ...prev, [id]: {} }))
//     setLoadingMap(prev => ({ ...prev, [id]: true }))

//     try {
//       const response = await fetch("/api/events", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       })

//       if (response.redirected) {
//         const redirectUrl = new URL(response.url)
//         router.push(redirectUrl.pathname + redirectUrl.search)
//       } else {
//         router.refresh()
//       }
//     } catch (err) {
//       console.error("Submission error:", err)
//     } finally {
//       setLoadingMap(prev => ({ ...prev, [id]: false }))
//     }
//   }

//   return (
//     <>
//       {Object.values(loadingMap).some(v => v) && <Loading />}

//       <div className="container mx-auto px-4 py-8 max-w-3xl">
//         <Card className="glass-panel border-0 shadow-xl">
//           <CardHeader>
//             <CardTitle className="text-3xl font-bold">
//               Create Events
//             </CardTitle>
//             <CardDescription>
//               Add multiple events easily
//             </CardDescription>
//           </CardHeader>

//           <CardContent>
//             {error && (
//               <div className="mb-6 bg-red-100 text-red-700 p-3 rounded">
//                 {error}
//               </div>
//             )}

//             {forms.map((item, index) => {
//               const errors = formErrors[item.id] || {}
//               const isLoading = loadingMap[item.id]

//               return (
//                 <form
//                   key={item.id}
//                   onSubmit={(e) => handleSubmit(e, item.id)}
//                   className="space-y-6 mb-10 border-b pb-6"
//                 >
//                   <div className="flex justify-between items-center">
//                     <h2 className="text-lg font-semibold">
//                       Event {index + 1}
//                     </h2>

//                     {forms.length > 1 && (
//                       <Button
//                         type="button"
//                         variant="destructive"
//                         onClick={() => removeForm(item.id)}
//                       >
//                         Delete
//                       </Button>
//                     )}
//                   </div>

//                   <Input name="title" placeholder="Title" className={errors.title ? "!border-red-500" : ""} />

//                   <textarea
//                     name="description"
//                     placeholder="Description"
//                     className={`w-full border p-2 rounded ${errors.description ? "border-red-500" : ""}`}
//                   />

//                   <div className="grid grid-cols-2 gap-4">
//                     <Input name="date" type="date" className={errors.date ? "!border-red-500" : ""} />
//                     <Input name="time" type="time" className={errors.time ? "!border-red-500" : ""} />
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <Input name="location" placeholder="Location" className={errors.location ? "!border-red-500" : ""} />
//                     <Input name="maxAttendees" type="number" placeholder="Max Attendees" className={errors.maxAttendees ? "!border-red-500" : ""} />
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <Input name="category" placeholder="Category" />
//                     <Input name="imageUrl" placeholder="Image URL" />
//                   </div>

//                   <div className="flex justify-end">
//                     <Button type="submit" disabled={isLoading}>
//                       {isLoading ? "Creating..." : "LOCK Event"}
//                     </Button>
//                   </div>
//                 </form>
//               )
//             })}

//             <div className="flex justify-center mt-4">
//               <Button type="button" onClick={addNewForm}>
//                 + Add Another Event
//               </Button>
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </>
//   )
// }









"use client"
import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Loading from "@/app/loading"
type FieldErrors = {
  title?: boolean
  description?: boolean
  date?: boolean
  time?: boolean
  location?: boolean
  maxAttendees?: boolean
}

export default function CreateEventPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const error = searchParams.get("error")

  // ❗ IMPORTANT: start empty (no SSR mismatch)
  const [forms, setForms] = React.useState<{ id: string }[]>([])
  const [formErrors, setFormErrors] = React.useState<Record<string, FieldErrors>>({})
  const [isLoading, setIsLoading] = React.useState(false)

  // ✅ Generate first form ONLY on client
  React.useEffect(() => {
    setForms([{ id: crypto.randomUUID() }])
  }, [])

  const addNewForm = () => {
    setForms(prev => [...prev, { id: crypto.randomUUID() }])
  }

  const removeForm = (id: string) => {
    setForms(prev => prev.filter(f => f.id !== id))

    setFormErrors(prev => {
      const updated = { ...prev }
      delete updated[id]
      return updated
    })
  }

  // ✅ Submit ALL forms
  const handleSubmitAll = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    const form = e.currentTarget
    const newErrors: Record<string, FieldErrors> = {}
    const events: any[] = []

    forms.forEach((item) => {
      const getValue = (name: string) =>
        (form.elements.namedItem(`${name}_${item.id}`) as HTMLInputElement)?.value

      const payload = {
        title: getValue("title"),
        description: getValue("description"),
        date: getValue("date"),
        time: getValue("time"),
        location: getValue("location"),
        maxAttendees: getValue("maxAttendees"),
        category: getValue("category"),
        imageUrl: getValue("imageUrl"),
      }

      const errors: FieldErrors = {}
      let hasError = false

      Object.entries(payload).forEach(([key, value]) => {
        if (
          ["title", "description", "date", "time", "location", "maxAttendees"].includes(key) &&
          (!value || String(value).trim() === "")
        ) {
          errors[key as keyof FieldErrors] = true
          hasError = true
        }
      })

      if (hasError) {
        newErrors[item.id] = errors
      }

      events.push(payload)
      if(!hasError) router.push("/")
    })

    if (Object.keys(newErrors).length > 0) {
      setFormErrors(newErrors)
      setIsLoading(false)
      return
    }

    try {
      await fetch("/api/events", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ events }),
      })

      router.refresh()
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  // ⛔ Prevent hydration flicker
  if (forms.length === 0) return null

  return (
    <>
      {isLoading && <Loading />}

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Card className="glass-panel border-0 shadow-xl">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Create Events</CardTitle>
            <CardDescription>Add multiple events easily</CardDescription>
          </CardHeader>

          <CardContent>
            {error && (
              <div className="mb-6 bg-red-100 text-red-700 p-3 rounded">
                {error}
              </div>
            )}

            {/* ✅ Single form */}
            <form onSubmit={handleSubmitAll}>
              {forms.map((item, index) => {
                const errors = formErrors[item.id] || {}

                return (
                  <div key={item.id} className="space-y-6 mb-10 border-b pb-6">
                    <div className="flex justify-between items-center">
                      <h2 className="text-lg font-semibold">
                        Event {index + 1}
                      </h2>

                      {forms.length > 1 && (
                        <Button
                          type="button"
                          variant="destructive"
                          onClick={() => removeForm(item.id)}
                        >
                          Delete
                        </Button>
                      )}
                    </div>

                    <Input
                      name={`title_${item.id}`}
                      placeholder="Title"
                      className={errors.title ? "!border-red-500" : ""}
                    />

                    <textarea
                      name={`description_${item.id}`}
                      placeholder="Description"
                      className={`w-full border p-2 rounded ${
                        errors.description ? "border-red-500" : ""
                      }`}
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        name={`date_${item.id}`}
                        type="date"
                        className={errors.date ? "!border-red-500" : ""}
                      />
                      <Input
                        name={`time_${item.id}`}
                        type="time"
                        className={errors.time ? "!border-red-500" : ""}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        name={`location_${item.id}`}
                        placeholder="Location"
                        className={errors.location ? "!border-red-500" : ""}
                      />
                      <Input
                        name={`maxAttendees_${item.id}`}
                        type="number"
                        placeholder="Max Attendees"
                        className={
                          errors.maxAttendees ? "!border-red-500" : ""
                        }
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Input
                        name={`category_${item.id}`}
                        placeholder="Category"
                      />
                      <Input
                        name={`imageUrl_${item.id}`}
                        placeholder="Image URL"
                      />
                    </div>
                  </div>
                )
              })}

              <div className="flex justify-between mt-6">
                <Button type="button" onClick={addNewForm}>
                  + Add Another Event
                </Button>

                <Button type="submit">
                  {isLoading ? "Creating..." : "Submit All Events"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  )
}