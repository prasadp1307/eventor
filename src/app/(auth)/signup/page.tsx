"use client"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function SignupPage() {
  const fallbackParams = useSearchParams()
  const error = fallbackParams.get("error")

  return (
    <div className="flex h-[calc(100vh-4rem)] items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold tracking-tight">Create an account</CardTitle>
          <CardDescription>Enter your information below to create your account.</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="mb-4 bg-red-100 text-red-700 p-2 text-sm rounded border border-red-200">
              {error}
            </div>
          )}
          <form action="/api/auth/signup" method="POST" className="space-y-4">
            <div className="space-y-2 flex flex-col pt-2">
              <Input id="name" name="name" placeholder="John Doe" required minLength={2}/>
            </div>
            <div className="space-y-2 flex flex-col">
              <Input id="email" name="email" type="email" placeholder="m@example.com" required/>
            </div>
            <div className="space-y-2 flex flex-col">
              <Input id="password" name="password" type="password" placeholder="Password" required minLength={6}/>
            </div>
            <Button className="w-full mt-4" type="submit">
              Sign up
            </Button>
          </form>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="underline hover:text-brand-600">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
