import { create } from "zustand";

export type ToastKind = "success" | "error";
export type ToastMessage = {
  id: number;
  kind: ToastKind;
  title: string;
  description?: string;
};

type ToastState = {
  messages: ToastMessage[];
  show: (kind: ToastKind, title: string, description?: string) => void;
  dismiss: (id: number) => void;
};

let nextToastId = 0;

export const useToastStore = create<ToastState>((set) => ({
  messages: [],
  show: (kind, title, description) => {
    const id = ++nextToastId;
    set((state) => ({
      messages: [...state.messages, { id, kind, title, description }].slice(-4),
    }));
  },
  dismiss: (id) => set((state) => ({
    messages: state.messages.filter((message) => message.id !== id),
  })),
}));

export const toast = {
  success: (title: string, description?: string) =>
    useToastStore.getState().show("success", title, description),
  error: (title: string, description?: string) =>
    useToastStore.getState().show("error", title, description),
};
