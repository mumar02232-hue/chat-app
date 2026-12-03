import currentProfile from "@/lib/current-profile";
import prisma from "@/lib/db";
import { MemberRole } from "@prisma/client";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  { params }: { params: { channelId: string } }
) {
  try {
    const profile = await currentProfile();
    const { name, type } = await req.json();
    const { searchParams } = new URL(req.url);
    const { channelId } = await params;

    const serverId = searchParams.get("serverId");

    if (!profile) {
      return new NextResponse("Unauthorised");
    }

    if (!serverId) {
      return new NextResponse("Server ID missing!!");
    }

    if (!channelId) {
      return new NextResponse("Member ID missing!!");
    }

    if (name === "general") {
      return new NextResponse("Name cannot be 'general'");
    }

    const server = await prisma.server.update({
      where: {
        id: serverId,
        members: {
          some: {
            profileId: profile.id,
            role: {
              in: [MemberRole.ADMIN, MemberRole.MODERATOR],
            },
          },
        },
      },
      data: {
        channels: {
          update: {
            where: {
              id: params.channelId,
              NOT: {
                name: "general",
              },
            },
            data: {
              name,
              type,
            },
          },
        },
      },
    });

    return NextResponse.json(server);
  } catch (error) {
    console.log(error);
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { channelId: string } }
) {
  try {
    const profile = await currentProfile();
    const { searchParams } = new URL(req.url);
    const { channelId } = await params;

    const serverId = searchParams.get("serverId");

    if (!profile) {
      return new NextResponse("Unauthorised");
    }

    if (!serverId) {
      return new NextResponse("Server ID missing!!");
    }

    if (!channelId) {
      return new NextResponse("Member ID missing!!");
    }

    const server = await prisma.server.update({
      where: {
        id: serverId,
        members: {
          some: {
            profileId: profile.id,
            role: {
              in: [MemberRole.ADMIN, MemberRole.MODERATOR],
            },
          },
        },
      },
      data: {
        channels: {
          delete: {
            id: params.channelId,
            name: {
              not: "general",
            },
          },
        },
      },
    });

    return NextResponse.json(server);
  } catch (error) {
    console.log(error);
  }
}
