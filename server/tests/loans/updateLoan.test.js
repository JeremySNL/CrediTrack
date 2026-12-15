import "dotenv/config.js";
import request from "supertest";
import app from "../../src/app.js";
import jwt from "jsonwebtoken";
import prisma from "../../src/prisma.js";

let user;
let client;
let loan;

const token = jwt.sign(
  {
    id: 1,
    email: "test@test.com",
    role: "USER",
  },
  process.env.JWT_SECRET,
  { expiresIn: "24h" },
);

describe("PUT /loans/:id", () => {
  beforeAll(async () => {
    user = await prisma.user.create({
      data: {
        name: "User Test",
        email: "test-loans@test.com",
        password: "123456",
        role: "USER",
      },
    });

    client = await prisma.client.create({
      data: {
        name: "Client Test",
        nationalId: "40228583528",
        phone: "8093930000",
        address: "Address Test",
      },
    });

    loan = await prisma.loan.create({
      data: {
        amount: 10000,
        interestRate: 5,
        installmentCount: 12,
        paymentFrequency: "MONTHLY",
        startDate: new Date("2026-09-01"),
        endDate: new Date("2027-09-01"),
        userId: user.id,
        clientId: client.id,
      },
    });
  });

  it("should update the loan successfully", async () => {
    const res = await request(app)
      .put(`/loans/${loan.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 12000,
        interestRate: 6,
        installmentCount: 12,
        paymentFrequency: "MONTHLY",
        startDate: "2026-09-01",
        endDate: "2027-09-01",
        userId: user.id,
        clientId: client.id,
      });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({
      id: loan.id,
    });
  });

  it("should reject a nonexistent loan", async () => {
    const res = await request(app)
      .put("/loans/999999")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 12000,
        userId: user.id,
        clientId: client.id,
      });

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with a negative or zero id", async () => {
    const res = await request(app)
      .put("/loans/-1")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 12000,
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with a non-numeric id", async () => {
    const res = await request(app)
      .put("/loans/asdasdad")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 12000,
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with invalid data", async () => {
    const res = await request(app)
      .put(`/loans/${loan.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: "amount-invalido",
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request without a token", async () => {
    const res = await request(app)
      .put(`/loans/${loan.id}`)
      .send({
        amount: 12000,
      });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with an invalid token", async () => {
    const res = await request(app)
      .put(`/loans/${loan.id}`)
      .set("Authorization", `Bearer token`)
      .send({
        amount: 12000,
      });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  afterAll(async () => {
    if (loan) {
      await prisma.loan.delete({
        where: {
          id: loan.id,
        },
      });
    }
    if (client) {
      await prisma.client.delete({
        where: {
          id: client.id,
        },
      });
    }
    if (user) {
      await prisma.user.delete({
        where: {
          id: user.id,
        },
      });
    }
  });
});