import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("mypassword", 10);

  const user = await prisma.user.upsert({
    where: { email: "test@example.com" },
    update: {},
    create: {
      name: "Test User",
      email: "test@example.com",
      password: hashedPassword,
    },
  });

  await prisma.note.createMany({
    data: [
      {
        title: "Welcome Note",
        content: "Welcome to your SaaS Notes App!",
        userId: user.id,
      },
      {
        title: "Sample Note",
        content: "This is a sample note.",
        userId: user.id,
      },
    ],
  });

  console.log("Database seeded successfully");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });


