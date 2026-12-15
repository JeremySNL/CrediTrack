import "dotenv/config.js";
import request from "supertest";
import app from "../../src/app.js";
import jwt from "jsonwebtoken";
import prisma from "../../src/prisma.js";

let client;

const token = jwt.sign(
  {
    id: 1,
    email: "test@test.com",
    role: "USER",
  },
  process.env.JWT_SECRET,
  { expiresIn: "24h" },
);

describe("GET /clients/:id", () => {
  beforeAll(async () => {
    client = await prisma.client.create({
      data: {
        name: "Test",
        nationalId: "40228583528",
        phone: "8093930000",
        address: "Olegario tenares #3",
      },
    });
  });

  it("should return the requested client", async () => {
    const res = await request(app)
      .get(`/clients/${client.id}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body).toMatchObject(client);
  });

  it("should reject a client that does not exist", async () => {
    const res = await request(app)
      .get("/clients/999999")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with a negative or zero id", async () => {
    const res = await request(app)
      .get(`/clients/-1`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with a non-numeric id", async () => {
    const res = await request(app)
      .get(`/clients/asdasdad`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request without a token", async () => {
    const res = await request(app).get(`/clients/${client.id}`);
    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with an invalid token", async () => {
    const res = await request(app)
      .get(`/clients/${client.id}`)
      .set("Authorization", `Bearer token`);
    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  afterAll(async () => {
    if (client) {
      await prisma.client.delete({
        where: {
          id: client.id,
        },
      });
    }
  });
});
