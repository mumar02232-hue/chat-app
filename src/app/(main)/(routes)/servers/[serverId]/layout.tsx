import ServerSidebar from "@/components/server/server-sidebar";
import currentProfile from "@/lib/current-profile";
import prisma from "@/lib/db";
import { redirect } from "next/navigation";

export default async function ServerLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { serverId: string };
}) {
  const profile = await currentProfile();
  if (!profile) return redirect("/sign-in");

  const { serverId } = await params;

  const server = await prisma.server.findUnique({
    where: {
      id: serverId,
      members: {
        some: {
          profileId: profile.id,
        },
      },
    },
  });

  if (!server) redirect("/");

  return (
    <div className="h-full flex flex-row">
      <div className="flex-shrink-0 border-r max-md:hidden h-full w-60 z-20 flex-col inset-y-0 sticky top-0">
        <ServerSidebar serverId={serverId} />
      </div>
      <main className="h-full flex-1">{children}</main>
    </div>
  );
}
