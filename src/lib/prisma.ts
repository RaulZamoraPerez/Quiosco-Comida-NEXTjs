import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["query"], // opcional: muestra las consultas en la consola
  }); 

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

//cliente de prisma q maneja las conexiones de prisma,
//  y básicamente si detecta una conexion global ya
//  no crea nuevas conexiones
