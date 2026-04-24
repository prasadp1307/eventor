import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { signJwt } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const database = db.read();
    const user = database.users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      return NextResponse.redirect(new URL("/login?error=" + encodeURIComponent("Invalid credentials"), req.url), 303);
    }

    const token = await signJwt({ id: user.id, email: user.email, name: user.name });

    const response = NextResponse.redirect(new URL("/", req.url), 303);

    response.cookies.set({
      name: "token",
      value: token,
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (error) {
    return NextResponse.redirect(new URL("/login?error=" + encodeURIComponent("Internal Server Error"), req.url), 303);
  }
}
