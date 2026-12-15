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

const data = {
  amount: 10000,
  interestRate: 5,
  installmentCount: 12,
  paymentFrequency: "MONTHLY",
  startDate: "2026-09-01",
  endDate: "2027-09-01",
};

describe("POST /loans", () => {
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
  });

  it("should create the loan successfully", async () => {
    const res = await request(app)
      .post("/loans")
      .set("Authorization", `Bearer ${token}`)
      .send({
        ...data,
        userId: user.id,
        clientId: client.id,
      });

    loan = res.body;

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      userId: user.id,
      clientId: client.id,
    });
  });

  it("should reject a loan without amount", async () => {
    const res = await request(app)
      .post("/loans")
      .set("Authorization", `Bearer ${token}`)
      .send({
        interestRate: 5,
        installmentCount: 12,
        paymentFrequency: "MONTHLY",
        startDate: "2026-09-01",
        endDate: "2027-09-01",
        userId: user.id,
        clientId: client.id,
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a loan without interestRate", async () => {
    const res = await request(app)
      .post("/loans")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 10000,
        installmentCount: 12,
        paymentFrequency: "MONTHLY",
        startDate: "2026-09-01",
        endDate: "2027-09-01",
        userId: user.id,
        clientId: client.id,
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a loan without installmentCount", async () => {
    const res = await request(app)
      .post("/loans")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 10000,
        interestRate: 5,
        paymentFrequency: "MONTHLY",
        startDate: "2026-09-01",
        endDate: "2027-09-01",
        userId: user.id,
        clientId: client.id,
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a loan without paymentFrequency", async () => {
    const res = await request(app)
      .post("/loans")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 10000,
        interestRate: 5,
        installmentCount: 12,
        startDate: "2026-09-01",
        endDate: "2027-09-01",
        userId: user.id,
        clientId: client.id,
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a loan without startDate", async () => {
    const res = await request(app)
      .post("/loans")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 10000,
        interestRate: 5,
        installmentCount: 12,
        paymentFrequency: "MONTHLY",
        endDate: "2027-09-01",
        userId: user.id,
        clientId: client.id,
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a loan without endDate", async () => {
    const res = await request(app)
      .post("/loans")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 10000,
        interestRate: 5,
        installmentCount: 12,
        paymentFrequency: "MONTHLY",
        startDate: "2026-09-01",
        userId: user.id,
        clientId: client.id,
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a loan without clientId", async () => {
    const res = await request(app)
      .post("/loans")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 10000,
        interestRate: 5,
        installmentCount: 12,
        paymentFrequency: "MONTHLY",
        startDate: "2026-09-01",
        endDate: "2027-09-01",
        userId: user.id,
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a loan with invalid data", async () => {
    const res = await request(app)
      .post("/loans")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: "amount-invalido",
        interestRate: 5,
        installmentCount: 12,
        paymentFrequency: "MONTHLY",
        startDate: "2026-09-01",
        endDate: "2027-09-01",
        userId: user.id,
        clientId: client.id,
      });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject a nonexistent client", async () => {
    const res = await request(app)
      .post("/loans")
      .set("Authorization", `Bearer ${token}`)
      .send({
        amount: 10000,
        interestRate: 5,
        installmentCount: 12,
        paymentFrequency: "MONTHLY",
        startDate: "2026-09-01",
        endDate: "2027-09-01",
        userId: user.id,
        clientId: 999999,
      });

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request without a token", async () => {
    const res = await request(app).post("/loans").send({
      ...data,
      userId: user.id,
      clientId: client.id,
    });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with an invalid token", async () => {
    const res = await request(app)
      .post("/loans")
      .set("Authorization", `Bearer token`)
      .send({
        ...data,
        userId: user.id,
        clientId: client.id,
      });

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  afterAll(async () => {
    if (loan && loan.id) {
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