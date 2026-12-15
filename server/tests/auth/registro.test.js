import "dotenv/config.js";
import request from "supertest";
import app from "../../src/app.js";
import prisma from "../../src/db.js";

let usuario;

describe("POST /auth/registro", () => {
  it("deberia registrar el usuario correctamente", async () => {
    const res = await request(app).post("/auth/registro").send({
      name: "test",
      email: "test-me@test.com",
      password: "12345",
      role: "USUARIO",
    });

    usuario = res.body;

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      id: usuario.id,
      name: usuario.name,
      email: usuario.email,
      role: usuario.role,
    });
  });

  it("deberia rechazar un email duplicado", async () => {
    await request(app).post("/auth/registro").send({
      name: "test",
      email: "test-me@test.com",
      password: "12345",
      role: "USUARIO",
    });

    const res = await request(app).post("/auth/registro").send({
      name: "otro usuario",
      email: "test-me@test.com",
      password: "12345",
      role: "USUARIO",
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");

    await prisma.usuario.deleteMany({
      where: { email: "test-me@test.com" },
    });
  });

  it("deberia rechazar un usuario sin name", async () => {
    const res = await request(app).post("/auth/registro").send({
      email: "test-sin-name@test.com",
      password: "12345",
      role: "USUARIO",
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("deberia rechazar un usuario sin email", async () => {
    const res = await request(app).post("/auth/registro").send({
      name: "test",
      password: "12345",
      role: "USUARIO",
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("deberia rechazar un usuario sin password", async () => {
    const res = await request(app).post("/auth/registro").send({
      name: "test",
      email: "test-sin-password@test.com",
      role: "USUARIO",
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  afterAll(async () => {
    await prisma.usuario.deleteMany({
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
