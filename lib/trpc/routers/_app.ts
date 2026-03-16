import { z } from "zod";
import { baseProcedure, createTRPCRouter } from "../init";
import db from "@/lib/prisma";

export const appRouter = createTRPCRouter({
  getAllUsers: baseProcedure.query(async () => {
    return await db.user.findMany();
  }),
  insertUser: baseProcedure
    .input(
      z.object({
        name: z.string(),
        email: z.string(),
      }),
    )
    .mutation(async ({ input }) => {
      return await db.user.create({
        data: {
          name: input.name,
          email: input.email,
        },
      });
    }),
  // deleteUser
  // editUser
});

export type AppRouter = typeof appRouter;
