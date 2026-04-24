import { signJwt, verifyJwt } from "@/lib/auth";

jest.mock("jose", () => ({
  SignJWT: jest.fn().mockImplementation(() => ({
    setProtectedHeader: jest.fn().mockReturnThis(),
    setIssuedAt: jest.fn().mockReturnThis(),
    setExpirationTime: jest.fn().mockReturnThis(),
    sign: jest.fn().mockResolvedValue("mocked-jwt-token"),
  })),
  jwtVerify: jest.fn().mockImplementation((token) => {
    if (token === "invalid.token.here") {
      throw new Error("Invalid token");
    }
    return {
      payload: { id: "123", email: "test@example.com", name: "Tester" },
    };
  }),
}));

describe("Auth Utilities", () => {
  it("should encode and decode a JWT payload correctly", async () => {
    const payload = { id: "123", email: "test@example.com", name: "Tester" };
    
    const token = await signJwt(payload);
    expect(token).toBe("mocked-jwt-token");

    const decoded = await verifyJwt(token);
    expect(decoded).not.toBeNull();
    if (decoded) {
      expect(decoded.id).toBe("123");
      expect(decoded.email).toBe("test@example.com");
    }
  });

  it("should return null on invalid token", async () => {
    const decoded = await verifyJwt("invalid.token.here");
    expect(decoded).toBeNull();
  });
});
