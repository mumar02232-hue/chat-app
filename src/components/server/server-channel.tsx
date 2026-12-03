"use client";

import { cn } from "@/lib/utils";
import { Channel, ChannelType, MemberRole, Server } from "@prisma/client";
import { Edit, Hash, Lock, Mic, Trash, Video } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import ActionTooltip from "../action-tooltip";
import { useModal } from "@/hooks/use-modal-store";

interface ServerChannelProps {
  channel: Channel;
  server: Server;
  role?: MemberRole;
}

const iconMap = {
  [ChannelType.TEXT]: Hash,
  [ChannelType.AUDIO]: Mic,
  [ChannelType.VIDEO]: Video,
};

export default function ServerChannel({
  channel,
  server,
  role,
}: ServerChannelProps) {
  const { onOpen } = useModal();
  const params = useParams();
  const router = useRouter();
  const Icon = iconMap[channel.type];

  const onClick = () => {
    router.push(`/servers/${params?.serverId}/channels/${channel.id}`);
  };

  return (
    <div
      className={cn(
        "group rounded-md flex items-center gap-x-2 w-full hover:bg-zinc-700 transition mb-1 px-2",
        params?.channelId === channel.id && "bg-zinc-700"
      )}
    >
      <button onClick={onClick} className="flex items-center gap-x-2 w-full py-2">
        <Icon className="flex-shrink-0 size-5 text-zinc-500" />
        <p
          className={cn(
            "line-clamp-1 font-semibold text-sm text-zinc-500 group-hover:text-zinc-600 transition",
            params?.channelId === channel.id && "text-primary"
          )}
        >
          {channel.name}
        </p>
      </button>
      {channel.name !== "general" && role !== MemberRole.GUEST && (
        <div className="ml-auto flex items-center gap-x-2">
          <ActionTooltip label="Edit">
            <Edit
              onClick={() => onOpen("editChannel", { server, channel })}
              className="hidden group-hover:block size-4 text-zinc-500 h-full hover:text-zinc-600 transition"
            />
          </ActionTooltip>
          <ActionTooltip label="Delete">
            <Trash
              onClick={() => onOpen("deleteChannel", { server, channel })}
              className="hidden group-hover:block size-4 text-zinc-500 hover:text-zinc-600 transition"
            />
          </ActionTooltip>
        </div>
      )}
      {channel.name === "general" && (
        <Lock className="ml-auto size-4 text-zinc-500" />
      )}
    </div>
  );
}
