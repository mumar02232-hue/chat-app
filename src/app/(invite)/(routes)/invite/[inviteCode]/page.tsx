import currentProfile from "@/lib/current-profile";
import prisma from "@/lib/db";
import { RedirectToSignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";

interface InviteCodePageProps {
    params: {
        inviteCode: string;
    }
}

export default async function InviteCodePage({params}: InviteCodePageProps) {
    const profile = await currentProfile();
    const { inviteCode } = await params

    if(!profile) return RedirectToSignIn;
    if(!inviteCode) return redirect("/");

    const existingServer = await prisma.server.findFirst({
        where: {
            inviteCode: params.inviteCode,
            members: {
                some: {
                    profileId: profile.id,
                }
            }
        }
    });

    if(existingServer) return redirect(`/servers/${existingServer.id}`);
    const server = await prisma.server.update({
        where: {
            inviteCode: params.inviteCode,
        },
        data: {
            members: {
                create: {
                    profileId:profile.id
                }
            }
        }
    })

    return (
        <div>

        </div>
    )
}