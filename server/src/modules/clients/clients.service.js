import prisma from "../../prisma.js";
import { AppError } from "../../utils/AppError.js";

// ADMIN sees every client; USER only sees their own
const ownerFilter = (user) => (user.role === "ADMIN" ? {} : { userId: user.id });

const findOwnedClient = async (id, user) => {
  const client = await prisma.client.findFirst({
    where: { id, ...ownerFilter(user) },
  });

  // Same response for "missing" and "not yours" so ids can't be probed
  if (!client) throw new AppError(404, "Client not found");

  return client;
};

const assertNationalIdAvailable = async (userId, nationalId, excludeId) => {
  const duplicate = await prisma.client.findFirst({
    where: { userId, nationalId, ...(excludeId && { id: { not: excludeId } }) },
  });

  if (duplicate) throw new AppError(409, "Client already exists");
};

export const getClients = (user) =>
  prisma.client.findMany({
    where: ownerFilter(user),
    orderBy: { id: "asc" },
  });

export const getClient = (id, user) => findOwnedClient(id, user);

export const createClient = async (
  { name, nationalId, phone, address },
  user,
) => {
  await assertNationalIdAvailable(user.id, nationalId);

  return prisma.client.create({
    data: { name, nationalId, phone, address, userId: user.id },
  });
};

export const updateClient = async (
  id,
  { name, nationalId, phone, address },
  user,
) => {
  const client = await findOwnedClient(id, user);

  await assertNationalIdAvailable(client.userId, nationalId, id);

  return prisma.client.update({
    where: { id },
    data: { name, nationalId, phone, address },
  });
};

export const deleteClient = async (id, user) => {
  await findOwnedClient(id, user);

  const loans = await prisma.loan.count({ where: { clientId: id } });

  if (loans > 0) {
    throw new AppError(409, "Client has loans and cannot be deleted");
  }

  await prisma.client.delete({ where: { id } });
};
