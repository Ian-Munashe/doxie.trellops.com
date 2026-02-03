"use client";

import { HeroUIProvider, ToastProvider } from "@heroui/react";

import { useGlobalState } from "@/stores";
import { Progress } from "@/components/progress";

export default function Providers({ children }: { children: React.ReactNode }) {
  const { isProgress } = useGlobalState();

  return (
    <HeroUIProvider>
      {children}
      {isProgress && <Progress />}
      <ToastProvider toastProps={{ timeout: 5000 }} placement="bottom-center" />
    </HeroUIProvider>
  );
}
