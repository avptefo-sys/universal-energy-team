"use client";
import dynamic from "next/dynamic";
const Globe = dynamic(() => import("react-globe.gl"), {
  ssr: false,
});
export default function GlobeComponent() {
  return (
    <div className="w-full h-full">
      <Globe
        width={500}
        height={500}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        backgroundColor="rgba(0,0,0,0)"
      />
    </div>
  );
}