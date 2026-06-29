"use client";
import dynamic from "next/dynamic";
const EarthCanvas = dynamic(
  () => import("./earth/EarthCanvas"),
  {
    ssr: false,
  }
);
export default function Earth() {
  return (
    <div className="h-[520px] w-[520px]">
      <EarthCanvas />
    </div>
  );
}