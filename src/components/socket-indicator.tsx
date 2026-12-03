"use client";

import { cn } from "@/lib/utils";
import { useSocket } from "./providers/socket-provider";

export default function SocketIndicator() {
  const { isConnected } = useSocket();

  return (
    <div
      className={cn(
        "w-4 h-4 rounded-full transition-all",
        isConnected ? "bg-emerald-600" : "bg-yellow-600"
      )}
    />
  );
}
