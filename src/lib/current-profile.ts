import { auth } from "@clerk/nextjs/server";
import prisma from "./db";

export default async function currentProfile() {
  const { userId } = await auth();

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
