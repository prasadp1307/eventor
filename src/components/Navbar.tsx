"use client"
import Link from "next/link"
import { useAuthStore } from "@/store/useAuthStore"
import { ThemeToggle } from "./ThemeToggle"
import { Button } from "./ui/button"
import { CalendarRange, LogOut, PlusCircle, UserCircle } from "lucide-react"
import { useRouter } from "next/navigation"

export function Navbar() {
  const { user } = useAuthStore()

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 dark:border-white/5 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto flex h-16 items-center px-4 justify-between max-w-7xl">
        <Link href="/" className="flex items-center space-x-2 transition-transform hover:scale-105 active:scale-95">
          <CalendarRange className="h-8 w-8 text-pink-500" />
          <span className="font-extrabold text-2xl hidden sm:inline-block bg-gradient-to-r from-pink-500 via-rose-400 to-orange-400 bg-clip-text text-transparent drop-shadow-sm">EventoRRr</span>
        </Link>

        <div className="flex items-center space-x-2 sm:space-x-4">
          <ThemeToggle />
          {user ? (
            <>
              <Link href="/events/create" className="hidden md:block">
                <Button variant="ghost" className="text-sm font-medium">
                  <PlusCircle className="mr-2 h-4 w-4" /> Create Event
                </Button>
              </Link>
              <Link href="/my-bookings" className="hidden md:block">
                <Button variant="ghost" className="text-sm font-medium">
                  My Bookings
                </Button>
              </Link>
              
              <div className="h-6 w-px bg-border hidden md:block mx-2"></div>
              
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex flex-col items-end mr-2">
                  <span className="text-xs font-semibold leading-none">{user.name}</span>
                  <span className="text-[10px] text-muted-foreground">{user.email}</span>
                </div>
                <form action="/api/auth/logout" method="POST" className="inline-block">
                  <Button variant="destructive" size="sm" className="rounded-full px-4" type="submit">
                    <LogOut className="h-4 w-4 sm:mr-2" />
                    <span className="hidden sm:inline">Logout</span>
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm" className="rounded-full">Login</Button>
              </Link>
              <Link href="/signup">
                <Button size="sm" className="rounded-full">Sign up</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
