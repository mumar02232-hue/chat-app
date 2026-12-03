import { Hash } from "lucide-react"
import MobileToggle from "../mobile-toggle"
import UserAvatar from "../user-avatar"
import SocketIndicator from "../socket-indicator"
import ChatVideoButton from "./chat-video-button"

interface ChatHeaderProp {
    serverId: string
    name: string
    type: "channel" | "conversation"
    imageUrl?: string
}

export default function ChatHeader({
    serverId, name, type, imageUrl
}: ChatHeaderProp) {
    return (
        <div className="text-base font-semibold px-1 flex items-center h-12 border-neutral-200 border-b-2">
            <MobileToggle serverId={serverId} />
            {type === "channel" && (
                <Hash className="size-5 text-zinc-500 mr-2" />
            )}
            {type === "conversation" && (
                <UserAvatar src={imageUrl} className="size-8 mr-2" />
            )}
            <p className="font-semibold text-base text-primary">
                {name}
            </p>
            <div className="ml-auto flex items-center">
                {type === "conversation" && (
                    <ChatVideoButton />
                )}
                <SocketIndicator />
            </div>
        </div>
    )
}