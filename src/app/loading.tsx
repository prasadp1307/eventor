"use client";

import { Loading } from "@/components/Loader";

export default function GlobalLoading() {
  return (
    <div className="flex h-[calc(100vh-64px)] w-full animate-in fade-in duration-300 items-center justify-center">
      <Loading />
    </div>
  );
}