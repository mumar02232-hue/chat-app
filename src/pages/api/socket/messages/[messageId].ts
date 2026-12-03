import currentProfilePages from "@/lib/current-profile pages";
import prisma from "@/lib/db";
import { NextApiResponseServerIO } from "@/lib/types";
import { MemberRole } from "@prisma/client";
import { NextApiRequest } from "next";

export async function handler(
    req: NextApiRequest,
    res: NextApiResponseServerIO,
) {
    if(req.method !== "DELETE" && req.method !== "PATCH") {
        return res.status(405)
    };

    try {
        const profile = await currentProfilePages(req);
        const {messageId, serverId, channelId} = req.query;
        const {content} = req.body;

        if(!profile) {
            return res.status(401);
        };

        if(!serverId) {
            return res.status(400);
        };

        if(!channelId) {
            return res.status(400);
        };

        const server = await prisma.server.findFirst({
            where: {
                id: serverId as string,
                members: {
                    some: {
                        profileId: profile.id,
                    }
                }
            },
            include: {
                members: true,
            }
        })

        if(!server) {
            return res.status(404);
        };

        const channel = await prisma.channel.findFirst({
            where: {
                id: channelId as string,
                serverId: serverId as string,
            }
        });

        if(!channel) {
            return res.status(404)
        };

        const member = server.members.find((member) => member.profileId === profile.id);

        if(!member) {
            return res.status(404)
        };

        let message = await prisma.message.findFirst({
            where: {
                id: messageId as string,
                channelId: channelId as string,
            },
            include: {
                member: {
                    include: {
                        profile: true,
                    }
                }
            }
        });

        if(!message || message.deleted) {
            return res.status(404);
        }

        const isMessageOwner = message.memberId === member.id;
        const isAdmin = member.role === MemberRole.ADMIN;
        const isModerator = member.role === MemberRole.MODERATOR;
        const canModify = isMessageOwner || isAdmin || isModerator;

        if(!canModify) {
            return res.status(401);
        };

        if(req.method === "DELETE") {
            message = await prisma.message.update({
                where: {
                    id: messageId as string,
                },
                data: {
                    fileUrl: null,
                    content: "This message has been deleted.",
                    deleted: true,
                },
                include: {
                    member: {
                        include: {
                            profile: true,
                        }
                    }
                }
            })
        }

        if(req.method === "PATCH") {
            if(!isMessageOwner) {
                return res.status(401);
            };

            message = await prisma.message.update({
                where: {
                    id: messageId as string,
                },
                data: {
                    content,
                },
                include: {
                    member: {
                        include: {
                            profile: true,
                        }
                    }
                }
            })
        }

        const updateKey = `chat:${channelId}:message:update`;

        res?.socket?.server?.io?.emit(updateKey, message);

        return res.status(200).json(message);
    } catch (error) {
        console.log(error)
    }
}