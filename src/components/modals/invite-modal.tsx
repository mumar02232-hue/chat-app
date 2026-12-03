"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { useModal } from "../../hooks/use-modal-store";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Check, Copy, RefreshCcw } from "lucide-react";
import useOrigin from "../../hooks/use-origin";
import { useState } from "react";
import axios from "axios";

export default function InviteModal() {
  const { onOpen, isOpen, onClose, type, data } = useModal();

  const origin = useOrigin();

  const isModalOpen = isOpen && type === "invite";

  const { server } = data;

  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const inviteUrl = `${origin}/invite/${server?.inviteCode}`;

  const onCopy = () => {
    navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 1000);
  };

  const onNew = async () => {
    try {
      setIsLoading(true);
      const res = await axios.patch(`/api/servers/${server?.id}/invite-code`);
      onOpen("invite", { server: res.data });
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Dialog open={isModalOpen} onOpenChange={onClose}>
      <DialogContent className="bg-white text-black p-0 overflow-hidden">
        <DialogHeader className="pt-8 px-6">
          <DialogTitle className="text-2xl font-bold text-center">
            Customize your server
          </DialogTitle>
        </DialogHeader>
        <div className="p-6">
          <Label className="uppercase text-xs font-bold text-zinc-500">
            Server Invite Link
          </Label>
          <div className="flex items-center mt-2 gap-x-2 w-full">
            <div className="flex items-center mt-2 gap-x-2 w-full">
              <p className="border border-border text-black p-2 w-full rounded-md">{inviteUrl}</p>
              <Button disabled={isLoading} onClick={onCopy} size="icon">
                {copied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
          <Button
            disabled={isLoading}
            onClick={onNew}
            variant="link"
            size="sm"
            className="text-xs text-zinc-500 mt-4"
          >
            Generate a new Link.
            <RefreshCcw className="h-4 w-4 mr-2" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
