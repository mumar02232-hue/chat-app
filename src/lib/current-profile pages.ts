import { getAuth } from "@clerk/nextjs/server";
import prisma from "./db";
import { NextApiRequest } from "next";

export default async function currentProfilePages(req: NextApiRequest) {
  const { userId } = getAuth(req);

  if (!userId) {
    return null;
  }
  
  const profile = await prisma.profile.findUnique({
    where: {
      id: userId,
    },
  });

  return profile;
}
