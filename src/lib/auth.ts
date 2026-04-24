import { SignJWT, jwtVerify, type JWTPayload } from "jose";

const SECRET_KEY = new TextEncoder().encode("mock-secret-key-super-secure");

export async function signJwt(payload: JWTPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(SECRET_KEY);
}

export async function verifyJwt(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    return payload as JWTPayload & { id: string; email: string; name: string };
  } catch {
    return null;
  }
}
