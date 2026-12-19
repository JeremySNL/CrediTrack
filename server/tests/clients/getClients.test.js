import "dotenv/config.js";
import request from "supertest";
import app from "../../src/app.js";
import { createTestUser, deleteTestUser } from "../helpers.js";

let user;
let token;

describe("GET /clients", () => {
  beforeAll(async () => {
    ({ user, token } = await createTestUser());
  });

  afterAll(async () => {
    await deleteTestUser(user.id);
  });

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
