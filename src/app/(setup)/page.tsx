import InitialModal from "@/components/modals/inital-modal";
import prisma from "@/lib/db";
import initialProfile from "@/lib/initial-profile";
import { redirect } from "next/navigation";

export default async function SetupPage() {
  const profile = await initialProfile();

  if (!profile) {
    return redirect("/sign-in");
  }

  const server = await prisma.server.findFirst({
    where: {
      members: {
        some: {
          profileId: profile.id,
        },
      },
    },
  });

  if (server) {
    return redirect(`/servers/${server.id}`);
  }

  return <InitialModal />;
}
