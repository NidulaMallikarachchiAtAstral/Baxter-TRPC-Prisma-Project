import { z } from "zod";
import { baseProcedure, createTRPCRouter } from "../init";
import db from "@/lib/prisma";

export const appRouter = createTRPCRouter({
  getAllUsers: baseProcedure.query(async () => {
    return await db.user.findMany();
  }),
  
});
// export type definition of API
export type AppRouter = typeof appRouter;
