import currentProfile from "@/lib/current-profile";
import prisma from "@/lib/db";
import { DirectMessage } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

const MESSAGES_BATCH = 10;

export async function GET(req: NextRequest) {
  try {
    const profile = await currentProfile();
    const { searchParams } = new URL(req.url);
    const cursor = searchParams.get("cursor");
    const conversationId = searchParams.get("conversationId");

    if (!profile) {
      return new NextResponse("Unauthorised");
    }

    if (!conversationId) {
      return new NextResponse("Conversation ID missing!!");
    }

    let messages: DirectMessage[] = [];

    if(cursor) {
        messages = await prisma.directMessage.findMany({
            take: MESSAGES_BATCH,
            skip: 1,
            cursor: {
                id: cursor,
            },
            where: {
                conversationId: conversationId,
            },
            include: {
                member: {
                    include: {
                        profile: true,
                    }
                }
            },
            orderBy: {
                createdAt: "desc",
            }
        })
    } else {
        messages = await prisma.directMessage.findMany({
            take: MESSAGES_BATCH,
            where: {
                conversationId: conversationId,
            },
            include: {
                member: {
                    include: {
                        profile: true,
                    }
                }
            },
            orderBy: {
                createdAt: "desc",
            }
        })
    }

    let nextCursor = null;

    if(messages.length === MESSAGES_BATCH) {
        nextCursor = messages[MESSAGES_BATCH - 1].id;
    }

    return NextResponse.json({
        items: messages,
        nextCursor,
    })
  } catch (error) {
    console.log(error);
  }
}
