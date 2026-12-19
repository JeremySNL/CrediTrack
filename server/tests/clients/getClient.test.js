import "dotenv/config.js";
import request from "supertest";
import app from "../../src/app.js";
import prisma from "../../src/prisma.js";
import { createTestUser, deleteTestUser } from "../helpers.js";

let client;

let user;
let token;

describe("GET /clients/:id", () => {
  beforeAll(async () => {
    ({ user, token } = await createTestUser());

    client = await prisma.client.create({
      data: {
        userId: user.id,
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
    await deleteTestUser(user.id);
  });
});
