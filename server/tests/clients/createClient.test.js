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
    rolee: "USER",
  },
  process.env.JWT_SECRET,
  { expiresIn: "24h" },
);

describe("POST /clients", () => {
  it("should create the client successfully", async () => {
    const data = {
      name: "Client Test",
      nationalId: "40228583528",
      phone: "8093930000",
      address: "Address Test",
    };

    const res = await request(app)
      .post("/clients")
      .set("Authorization", `Bearer ${token}`)
      .send(data);

    client = res.body;

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject(data);
  });

  it("should reject a client without name", async () => {
    const res = await request(app)
      .post("/clients")
      .set("Authorization", `Bearer ${token}`)
      .send({
        nationalId: "40228583528",
        phone: "8093930000",
        address: "Address Test",
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a client without nationalId", async () => {
    const res = await request(app)
      .post("/clients")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Client Test",
        phone: "8093930000",
        address: "Address Test",
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a client without phone", async () => {
    const res = await request(app)
      .post("/clients")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Client Test",
        nationalId: "40228583528",
        address: "Address Test",
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a client without address", async () => {
    const res = await request(app)
      .post("/clients")
      .set("Authorization", `Bearer ${token}`)
      .send({
        name: "Client Test",
        nationalId: "40228583528",
        phone: "8093930000",
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request without a token", async () => {
    const res = await request(app).post("/clients").send({
      name: "Client Test",
      nationalId: "40228583528",
      phone: "8093930000",
      address: "Address Test",
    });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with an invalid token", async () => {
    const res = await request(app)
      .post("/clients")
      .set("Authorization", `Bearer token`)
      .send({
        name: "Client Test",
        nationalId: "40228583528",
        phone: "8093930000",
        address: "Address Test",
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