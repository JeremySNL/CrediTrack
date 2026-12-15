import "dotenv/config.js";
import request from "supertest";
import app from "../../src/app.js";
import prisma from "../../src/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

let user;
const password = "123456";

describe("POST /auth/login", () => {
  beforeAll(async () => {
    const hash = await bcrypt.hash(password, 10);

    user = await prisma.user.create({
      data: {
        name: "User Test",
        email: "test-me@test.com",
        password: hash,
        role: "USER",
      },
    });
  });

  it("should log in successfully", async () => {
    const res = await request(app).post("/auth/login").send({
      email: user.email,
      password: password,
    });

    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("token");
    expect(typeof res.body.token).toBe("string");

    const decoded = jwt.verify(res.body.token, process.env.JWT_SECRET);

    expect(decoded).toMatchObject({
      id: user.id,
      email: user.email,
      role: user.role,
    });
  });

  it("should reject login without email", async () => {
    const res = await request(app).post("/auth/login").send({
      password: password,
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject login without password", async () => {
    const res = await request(app).post("/auth/login").send({
      email: user.email,
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject an incorrect password", async () => {
    const res = await request(app).post("/auth/login").send({
      email: user.email,
      password: "contraseña-incorrecta",
    });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a nonexistent email", async () => {
    const res = await request(app).post("/auth/login").send({
      email: "no-existe@test.com",
      password: password,
    });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  afterAll(async () => {
    if (user) {
      await prisma.user.delete({
        where: {
          id: user.id,
        },
      });
    }
  });
});
