/**
 * Seed / promote demo ADMIN.
 *
 *   SEED_ADMIN_EMAIL=admin@example.com SEED_ADMIN_PASSWORD=Admin123! npm run db:seed
 *
 * If the user exists, role is set to ADMIN (password updated when SEED_ADMIN_PASSWORD is set).
 * If missing, creates the user with that email/password.
 */

import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { hashSync } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  if (!email) {
    console.log(
      "SEED_ADMIN_EMAIL no está definido — no se crea/promueve admin.",
    );
    console.log(
      "Ejemplo: SEED_ADMIN_EMAIL=admin@cot.local SEED_ADMIN_PASSWORD=Admin123! npm run db:seed",
    );
    return;
  }

  const password =
    process.env.SEED_ADMIN_PASSWORD?.trim() || "Admin123!";
  const passwordHash = hashSync(password, 12);

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    await prisma.user.update({
      where: { email },
      data: {
        role: "ADMIN",
        ...(process.env.SEED_ADMIN_PASSWORD
          ? { passwordHash }
          : {}),
      },
    });
    console.log(`Promovido a ADMIN: ${email}`);
    return;
  }

  await prisma.user.create({
    data: {
      email,
      name: "Admin demo",
      certificateName: "Admin demo",
      passwordHash,
      role: "ADMIN",
    },
  });
  console.log(`Creado ADMIN: ${email} (password desde SEED_ADMIN_PASSWORD o Admin123!)`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
