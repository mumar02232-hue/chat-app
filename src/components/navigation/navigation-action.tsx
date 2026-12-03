"use client";

import { Plus } from "lucide-react";
import ActionTooltip from "../action-tooltip";
import { useModal } from "../../hooks/use-modal-store";

export default function NavigationAction() {
  const {onOpen} = useModal();

  return (
    <ActionTooltip side="right" align="center" label="Create a server">
      <button className="group flex items-center" onClick={() => onOpen("createServer")}>
        <div className="border border-border flex mx-3 h-[48px] w-[48px] rounded-2xl group-hover:rounded-lg transition-all overflow-hidden items-center justify-center bg-background group-hover:bg-primary-foreground">
          <Plus
            className="group-hover:rotate-180 transition text-emerald-500"
            size={25}
          />
        </div>
      </button>
    </ActionTooltip>
  );
}
