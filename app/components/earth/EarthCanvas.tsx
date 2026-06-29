"use client";
import { Canvas } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
function Globe() {
  const earthTexture = useTexture("/textures/earth.jpeg");
  return (
    <mesh rotation={[0.5, 0.5, 0]}>
      <sphereGeometry args={[2, 128, 128]} />
      <meshStandardMaterial map={earthTexture} />
    </mesh>
  );
}
export default function EarthCanvas() {
  return (
    <Canvas
      style={{ width: "100%", height: "100%" }}
      camera={{ position: [0, 0, 6], fov: 45 }}
    >
      <ambientLight intensity={2} />
      <directionalLight
        position={[5, 3, 5]}
        intensity={2}
      />
      <Globe />
    </Canvas>
  );
}