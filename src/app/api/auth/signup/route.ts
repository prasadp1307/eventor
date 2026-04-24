import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { signJwt } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const database = db.read();
    
    if (database.users.some(u => u.email === email)) {
      return NextResponse.redirect(new URL("/signup?error=" + encodeURIComponent("Email already registered"), req.url), 303);
    }

    const newUser = {
      id: "usr_" + Math.random().toString(36).substring(2, 9),
      name,
      email,
      password,
    };

    database.users.push(newUser);
    db.write(database);

    const token = await signJwt({ id: newUser.id, email: newUser.email, name: newUser.name });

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
    return NextResponse.redirect(new URL("/signup?error=" + encodeURIComponent("Internal Server Error"), req.url), 303);
  }
}
