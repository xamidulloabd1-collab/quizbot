"use client";
import dynamic from "next/dynamic";
const BotSimulatorClient = dynamic(() => import("./BotSimulatorClient"), {
  ssr: false,
  loading: () => <div className="p-10">Yuklanmoqda...</div>,
});
export default function Page() { return <BotSimulatorClient />; }
