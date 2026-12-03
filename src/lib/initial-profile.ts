import { currentUser } from "@clerk/nextjs/server";
import prisma from "./db";
import { redirect } from "next/navigation";

export default async function initialProfile() {
    const user = await currentUser();

    if(!user) {
        return redirect("/sign-in");
    }

    const profile = await prisma.profile.findUnique({
        where: {
            id: user.id
        }
    });

    if(profile) {
        return profile
    }

    const newProfile = await prisma.profile.create({
        data: {
            id: user.id,
            name: `${user.firstName} ${user.lastName}`,
            email: user.emailAddresses[0].emailAddress,
            avatarUrl: user.imageUrl,
        }
    })

    return newProfile;  
}