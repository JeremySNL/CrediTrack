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

describe("PUT /clients/:id", () => {
  beforeAll(async () => {
    client = await prisma.client.create({
      data: {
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
    if (client) {
      await prisma.client.delete({
        where: {
          id: client.id,
        },
      });
    }
  });
});