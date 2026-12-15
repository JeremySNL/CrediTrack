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

describe("GET /clients", () => {
  it("should return all clients", async () => {
    const res = await request(app)
      .get("/clients")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it("should reject request without a token", async () => {
    const res = await request(app).get("/clients");
    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with an invalid token", async () => {
    const res = await request(app)
      .get("/clients")
      .set("Authorization", `Bearer token-falsisimo`);
    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });
});
