import currentProfile from "@/lib/current-profile";
import prisma from "@/lib/db";
import { redirect } from "next/navigation";
import NavigationAction from "./navigation-action";
import { Separator } from "../ui/separator";
import NavigationItem from "./navigation-item";
import { ModeToggle } from "../mode-toggle";
import { ScrollArea } from "@/components/ui/scroll-area";
import { UserButton } from "@clerk/nextjs";

export default async function NavigationSidebar() {
  const profile = await currentProfile();
  if (!profile) return redirect("/");

  const servers = await prisma.server.findMany({
    where: {
      members: {
        some: {
          profileId: profile.id,
        },
      },
    },
  });

  return (
    <div className="border-r space-y-4 flex flex-col items-center h-full text-primary-foreground w-full py-3">
      <NavigationAction />
      <Separator className="h-[2px] bg-zinc-300 rounded-md w-10 mx-auto" />
      <ScrollArea className="flex-1 w-full">
        {!!servers.length && (
          <>
            {servers.map((server) => (
              <div key={server.id} className="mb-4">
                <div className="mb-4">
                  <NavigationItem
                    id={server.id}
                    imageUrl={server.imageUrl}
                    name={server.name}
                  />
                </div>
              </div>
            ))}
          </>
        )}
      </ScrollArea>
      <div className="pb-3 mt-auto flex items-center flex-col gap-4">
        <ModeToggle />
        <UserButton
          appearance={{
            elements: {
              avatarBox: "h-[48px] w-[48px]",
            },
          }}
        />
      </div>
    </div>
  );
}
