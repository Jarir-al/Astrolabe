import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }), //Prisma adapter, allows for better-auth and prsima client to communicate
  emailAndPassword: {
    enabled: true, //Email and password verification
  },
});

// Adapter processes credentails through prisma
