import currentProfile from "@/lib/current-profile";
import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  { params }: { params: { serverId: string } }
) {
  try {
    const profile = await currentProfile();
    const { serverId } = await params;

    if (!profile) return new NextResponse("Unauthorised", { status: 401 });
    if (!serverId)
      return new NextResponse("Server ID Missing", { status: 400 });

    const server = await prisma.server.update({
      where: {
        id: serverId,
        profileId: {
          not: profile.id,
        },
        members: {
            some: {
                profileId: profile.id,
            }
        }
      },
      data: {
        members: {
            deleteMany: {
                profileId: profile.id
            }
        }
      },
    });

    return NextResponse.json(server);
  } catch (error) {
    console.log(error);
    return new NextResponse("An error occurred", { status: 500 });
  }
}
