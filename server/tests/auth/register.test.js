import "dotenv/config.js";
import request from "supertest";
import app from "../../src/app.js";
import prisma from "../../src/prisma.js";

let user;

describe("POST /auth/register", () => {
  it("should register the user successfully", async () => {
    const res = await request(app).post("/auth/register").send({
      name: "test",
      email: "test-me@test.com",
      password: "12345",
      role: "USER",
    });

    user = res.body;

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  });

  it("should reject a duplicate email", async () => {
    await request(app).post("/auth/register").send({
      name: "test",
      email: "test-me@test.com",
      password: "12345",
      role: "USER",
    });

    const res = await request(app).post("/auth/register").send({
      name: "otro user",
      email: "test-me@test.com",
      password: "12345",
      role: "USER",
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");

    await prisma.user.deleteMany({
      where: { email: "test-me@test.com" },
    });
  });

  it("should reject a user without name", async () => {
    const res = await request(app).post("/auth/register").send({
      email: "test-sin-name@test.com",
      password: "12345",
      role: "USER",
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a user without email", async () => {
    const res = await request(app).post("/auth/register").send({
      name: "test",
      password: "12345",
      role: "USER",
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a user without password", async () => {
    const res = await request(app).post("/auth/register").send({
      name: "test",
      email: "test-sin-password@test.com",
      role: "USER",
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  afterAll(async () => {
    await prisma.user.deleteMany({
      where: {
        email: {
          in: [
            "test-me@test.com",
            "test-sin-password@test.com",
            "test-sin-name@test.com",
          ],
        },
      },
    });
  });
});
