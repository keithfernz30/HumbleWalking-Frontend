import React, { useRef, useEffect, Suspense, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture, Text, Billboard } from "@react-three/drei";
import { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { gsap } from "gsap";

// ------------------------
// Types
// ------------------------
interface CountryCoords {
  lat: number;
  lon: number;
}

// ------------------------
// Country Data
// ------------------------
const countryData: Record<string, CountryCoords> = {
  "United States": { lat: 39.8283, lon: -98.5795 },
  "United Kingdom": { lat: 55.3781, lon: -3.436 },
  Canada: { lat: 56.1304, lon: -106.3468 },
  Australia: { lat: -25.2744, lon: 133.7751 },
  Germany: { lat: 51.1657, lon: 10.4515 },
  France: { lat: 46.2276, lon: 2.2137 },
  Ireland: { lat: 53.4129, lon: -8.2439 },
  Japan: { lat: 36.2048, lon: 138.2529 },
  Singapore: { lat: 1.3521, lon: 103.8198 },
  Italy: { lat: 41.8719, lon: 12.5674 },
  Netherlands: { lat: 52.1326, lon: 5.2913 },
  "New Zealand": { lat: -40.9006, lon: 174.886 },
  "South Korea": { lat: 35.9078, lon: 127.7669 },
  Spain: { lat: 40.4637, lon: -3.7492 },
  Sweden: { lat: 60.1282, lon: 18.6435 },
};

// ------------------------
// GlobeMesh Component
// ------------------------
function GlobeMesh({
  targetCountry,
  onAnimationComplete,
  controlsRef,
}: {
  targetCountry?: string;
  onAnimationComplete?: () => void;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const globeRef = useRef<THREE.Mesh>(null);
  const pinRef = useRef<THREE.Object3D>(null);

  const texture = useTexture(
    "https://unpkg.com/three-globe/example/img/earth-day.jpg"
  );

  const latLonToVector3 = (
    lat: number,
    lon: number,
    radius: number
  ): THREE.Vector3 => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  };

  useEffect(() => {
    const controls = controlsRef.current;
    if (controls) controls.autoRotate = !targetCountry;

    if (targetCountry && countryData[targetCountry]) {
      const data = countryData[targetCountry];
      const pinPosition = latLonToVector3(data.lat, data.lon, 1.05);
      const cameraPosition = latLonToVector3(data.lat, data.lon, 2.5);

      if (pinRef.current) {
        pinRef.current.position.copy(pinPosition);
        pinRef.current.visible = true;
      }

      if (controls) controls.enabled = false;

      gsap.to(camera.position, {
        x: cameraPosition.x,
        y: cameraPosition.y,
        z: cameraPosition.z,
        duration: 2.5,
        ease: "power3.inOut",
        onUpdate: () => camera.lookAt(0, 0, 0),
        onComplete: () => {
          if (controls) controls.enabled = true;
          onAnimationComplete && onAnimationComplete();
        },
      });
    } else {
      if (pinRef.current) pinRef.current.visible = false;
    }
  }, [targetCountry, controlsRef, camera, onAnimationComplete]);

  return (
    <>
      <mesh ref={globeRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial map={texture} color="white" roughness={0.7} />
      </mesh>
      <Billboard ref={pinRef as any} visible={false}>
        <Text fontSize={0.05} color="red">
          📍
        </Text>
      </Billboard>
    </>
  );
}

// ------------------------
// Loader
// ------------------------
function Loader() {
  return null;
}

// ------------------------
// Main Globe Component with Buttons
// ------------------------
export default function Globe() {
  const [selectedCountry, setSelectedCountry] = useState<string | undefined>();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <div style={{ flex: 1 }}>
        <Canvas camera={{ position: [0, 0, 3.5], fov: 60 }}>
          <ambientLight color="#ffffff" intensity={0.5} />
          <directionalLight
            color="#ffffff"
            position={[5, 5, 5]}
            intensity={1.5}
          />
          <directionalLight
            color="#ffffff"
            position={[-5, -5, -2]}
            intensity={0.5}
          />
          <Suspense fallback={<Loader />}>
            <GlobeMesh
              targetCountry={selectedCountry}
              onAnimationComplete={() => console.log("Done animating")}
              controlsRef={controlsRef}
            />
          </Suspense>
          <OrbitControls
            ref={controlsRef}
            enableDamping
            dampingFactor={0.05}
            enablePan={false}
            enableZoom={false}
            minDistance={2.5}
            maxDistance={5}
            autoRotate
            autoRotateSpeed={0.4}
          />
        </Canvas>
      </div>
      <div
        style={{
          width: "250px",
          padding: "1rem",
          background: "#f0f0f0",
          borderLeft: "1px solid #ccc",
          overflowY: "auto",
        }}
      >
        <h3>Select a Country</h3>
        {Object.keys(countryData).map((country) => (
          <button
            key={country}
            onClick={() => setSelectedCountry(country)}
            style={{
              display: "block",
              margin: "0.25rem 0",
              padding: "0.5rem",
              width: "100%",
              background: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {country}
          </button>
        ))}
        <button
          onClick={() => setSelectedCountry(undefined)}
          style={{
            marginTop: "1rem",
            padding: "0.5rem",
            width: "100%",
            background: "#6c757d",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Reset Globe
        </button>
      </div>
    </div>
  );
}
