import jwt from "jsonwebtoken";
import prisma from "../src/prisma.js";

// Creates a real user (clients/loans reference users by foreign key) and a token for it
export const createTestUser = async () => {
  const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const user = await prisma.user.create({
    data: {
      name: "Test User",
      email: `test-${suffix}@test.com`,
      password: "not-a-real-hash",
    },
  });

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "24h" },
  );

  return { user, token };
};

// Removes the user's clients first so the foreign key doesn't block the delete
export const deleteTestUser = async (userId) => {
  await prisma.client.deleteMany({ where: { userId } });
  await prisma.user.deleteMany({ where: { id: userId } });
};
