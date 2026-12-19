import "dotenv/config.js";
import request from "supertest";
import app from "../../src/app.js";
import prisma from "../../src/prisma.js";
import { createTestUser, deleteTestUser } from "../helpers.js";

let client;

let user;
let token;

describe("PUT /clients/:id", () => {
  beforeAll(async () => {
    ({ user, token } = await createTestUser());

    client = await prisma.client.create({
      data: {
        userId: user.id,
        name: "Client Test",
        nationalId: "40228583528",
        phone: "8093930000",
        address: "Address Test",
      },
    });
  });

  it("should update the client successfully", async () => {
    const res = await request(app)
      .put(`/clients/${client.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Client Actualizado",
        nationalId: "40228583528",
        phone: "8093930000",
        address: "Address Actualizada",
      });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      id: client.id,
      name: "Client Actualizado",
    });
  });

  it("should reject a nonexistent client", async () => {
    const res = await request(app)
      .put("/clients/999999")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Client Actualizado",
        nationalId: "40228583528",
        phone: "8093930000",
        address: "Address Actualizada",
      });

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with a negative or zero id", async () => {
    const res = await request(app)
      .put("/clients/-1")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Client Actualizado",
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with a non-numeric id", async () => {
    const res = await request(app)
      .put("/clients/asdasdad")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Client Actualizado",
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with invalid data", async () => {
    const res = await request(app)
      .put(`/clients/${client.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        nationalId: "40228583528",
        phone: "8093930000",
        address: "Address Actualizada",
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request without a token", async () => {
    const res = await request(app)
      .put(`/clients/${client.id}`)
      .send({
        name: "Client Actualizado",
      });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with an invalid token", async () => {
    const res = await request(app)
      .put(`/clients/${client.id}`)
      .set("Authorization", `Bearer token`)
      .send({
        name: "Client Actualizado",
      });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  afterAll(async () => {
    await deleteTestUser(user.id);
  });
});