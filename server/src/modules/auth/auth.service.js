import { prisma } from "../../prisma.js";

const registerUser = async (name, email, password, role) => {
  const existe = await prisma.usuario.findUnique({
    where: { email },
  });

  if (existe) {
    return res.status(400).json({
      error: "El usuario ya existe",
    });
  }

  const hash = await bcrypt.hash(password, 10);

  return (usuario = await prisma.usuario.create({
    data: {
      name,
      email,
      password: hash,
      role,
    },
  }));
};
