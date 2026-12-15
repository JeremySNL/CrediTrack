import "dotenv/config.js";
import request from "supertest";
import app from "../../src/app.js";
import jwt from "jsonwebtoken";

const token = jwt.sign(
  {
    id: 1,
    email: "test@test.com",
    role: "USER",
  },
  process.env.JWT_SECRET,
  { expiresIn: "24h" },
);

describe("GET /loans", () => {
  it("should return all loans", async () => {
    const res = await request(app)
      .get("/loans")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it("should reject request without a token", async () => {
    const res = await request(app).get("/loans");
    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with an invalid token", async () => {
    const res = await request(app)
      .get("/loans")
      .set("Authorization", `Bearer token-falsisimo`);
    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });
});