import "dotenv/config.js";
import request from "supertest";
import app from "../../src/app.js";
import jwt from "jsonwebtoken";
import prisma from "../../src/prisma.js";

let user;
let client;
let loan;
let installment;
let payment;

const token = jwt.sign(
  {
    id: 1,
    email: "test@test.com",
    role: "USER",
  },
  process.env.JWT_SECRET,
  { expiresIn: "24h" },
);

describe("GET /installments/:id/payments", () => {
  beforeAll(async () => {
    user = await prisma.user.create({
      data: {
        name: "User Test",
        email: "test-payments@test.com",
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

    installment = await prisma.installment.create({
      data: {
        amount: 1000,
        paidAmount: 0,
        pendingAmount: 1000,
        loanId: loan.id,
      },
    });

    payment = await prisma.payment.create({
      data: {
        amount: 500,
        date: new Date("2026-09-15"),
        installmentId: installment.id,
      },
    });
  });

  it("should return the payments of the installment", async () => {
    const res = await request(app)
      .get(`/installments/${installment.id}/payments`)
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it("should reject a nonexistent installment", async () => {
    const res = await request(app)
      .get("/installments/999999/payments")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with a negative or zero id", async () => {
    const res = await request(app)
      .get("/installments/-1/payments")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with a non-numeric id", async () => {
    const res = await request(app)
      .get("/installments/asdasdad/payments")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request without a token", async () => {
    const res = await request(app).get(`/installments/${installment.id}/payments`);

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  it("should reject request with an invalid token", async () => {
    const res = await request(app)
      .get(`/installments/${installment.id}/payments`)
      .set("Authorization", `Bearer token`);

    expect(res.status).toBe(401);
    expect(res.body).toHaveProperty("error");
  });

  afterAll(async () => {
    if (payment) {
      await prisma.payment.delete({
        where: {
          id: payment.id,
        },
      });
    }
    if (installment) {
      await prisma.installment.delete({
        where: {
          id: installment.id,
        },
      });
    }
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