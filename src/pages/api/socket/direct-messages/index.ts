import currentProfilePages from "@/lib/current-profile pages";
import prisma from "@/lib/db";
import { NextApiResponseServerIO } from "@/lib/types";
import { NextApiRequest } from "next";

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponseServerIO,
) {
    if (req.method !== "POST") {
        return res.status(405).json({error: "Method not allowed"});
    }

    try {
        const profile = await currentProfilePages(req);
        const { content, fileUrl } = req.body;
        const { conversationId } = req.query;

        if(!profile) {
            return res.status(401);
        }

        if(!conversationId) {
            return res.status(400);
        }

        if(!content) {
            return res.status(400);
        }

        const conversation = await prisma.conversation.findFirst({
            where: {
                id: conversationId as string,
                OR: [
                    {
                        memberOne: {
                            profileId: profile.id
                        }
                    },
                    {
                        memberTwo: {
                            profileId: profile.id
                        }
                    }
                ]
            },
            include: {
                memberOne: {
                    include: {
                        profile: true
                    }
                },
                memberTwo: {
                    include: {
                        profile: true
                    }
                }
            }
        })

        if(!conversation) {
            return res.status(404);
        }

        const member = conversation.memberOne.profileId === profile.id ? conversation.memberOne : conversation.memberTwo;

        if (!member) {
            return res.status(404);
        }

        const directMessage = await prisma.directMessage.create({
            data: {
                content,
                fileUrl,
                conversationId: conversationId as string,
                memberId: member.id
            },
            include: {
                member: {
                    include: {
                        profile: true,
                    }
                }
            }
        });

        const conversationKey = `chat:${conversationId}:messages`

        res?.socket?.server?.io?.emit(conversationKey, directMessage)

        return res.status(200).json(directMessage)
    } catch (error) {
        console.log(error)
    }
}