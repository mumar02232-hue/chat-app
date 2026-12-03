/* eslint-disable @typescript-eslint/no-explicit-any */
import { Channel, ChannelType, Server } from "@prisma/client";
import { create } from "zustand";

export type Modaltype =
  | "createServer"
  | "invite"
  | "editServer"
  | "members"
  | "createChannel"
  | "leaveServer"
  | "deleteServer"
  | "deleteChannel"
  | "editChannel"
  | "messageFile"
  | "deleteMessage";

interface ModalData {
  channel?: Channel;
  server?: Server;
  channelType?: ChannelType;
  apiUrl?: string;
  query?: Record<string, any>;
}

interface ModalStore {
  type: Modaltype | null;
  data: ModalData;
  isOpen: boolean;
  onOpen: (type: Modaltype, data?: ModalData) => void;
  onClose: () => void;
}

export const useModal = create<ModalStore>((set) => ({
  type: null,
  data: {},
  isOpen: false,
  onOpen: (type, data = {}) => set({ isOpen: true, type, data }),
  onClose: () => set({ type: null, isOpen: false }),
}));
