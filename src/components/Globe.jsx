import React, { useRef, useEffect, Suspense } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, useTexture, Text, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';

function GlobeMesh({ targetCountry, onAnimationComplete }) {
  const { camera, controls } = useThree();
  const globeRef = useRef();
  const pinRef = useRef();

  const texture = useTexture('https://unpkg.com/three-globe/example/img/earth-day.jpg');

  const countryData = { 
    "United States": { lat: 39.8283, lon: -98.5795 },
    "United Kingdom": { lat: 55.3781, lon: -3.4360 },
    "Canada": { lat: 56.1304, lon: -106.3468 },
    "Australia": { lat: -25.2744, lon: 133.7751 },
    "Germany": { lat: 51.1657, lon: 10.4515 },
    "France": { lat: 46.2276, lon: 2.2137 },
    "Ireland": { lat: 53.4129, lon: -8.2439 },
    "Japan": { lat: 36.2048, lon: 138.2529 },
    "Singapore": { lat: 1.3521, lon: 103.8198 },
    "Italy": { lat: 41.8719, lon: 12.5674 },
    "Netherlands": { lat: 52.1326, lon: 5.2913 },
    "New Zealand": { lat: -40.9006, lon: 174.8860 },
    "South Korea": { lat: 35.9078, lon: 127.7669 },
    "Spain": { lat: 40.4637, lon: -3.7492 },
    "Sweden": { lat: 60.1282, lon: 18.6435 },
  };

  const latLonToVector3 = (lat, lon, radius) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  };

  useEffect(() => {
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
        x: cameraPosition.x, y: cameraPosition.y, z: cameraPosition.z,
        duration: 2.5, ease: "power3.inOut",
        onUpdate: () => camera.lookAt(0, 0, 0),
        onComplete: () => {
          if (controls) controls.enabled = true;
          onAnimationComplete && onAnimationComplete();
        },
      });
    } else {
      if (pinRef.current) pinRef.current.visible = false;
    }
  }, [targetCountry, controls, camera, onAnimationComplete]);

  return (
    <>
      <mesh ref={globeRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial map={texture} color="white" roughness={0.7} />
      </mesh>
      <Billboard ref={pinRef} visible={false}>
        <Text fontSize={0.05} color="red">
          📍
        </Text>
      </Billboard>
    </>
  );
}

function Loader() {
  return null;
}

export default function Globe({ targetCountry, onAnimationComplete }) {
  return (
    <Canvas camera={{ position: [0, 0, 3.5], fov: 60 }}>
      <ambientLight color="#ffffff" intensity={0.5} />
      <directionalLight color="#ffffff" position={[5, 5, 5]} intensity={1.5} />
      <directionalLight color="#ffffff" position={[-5, -5, -2]} intensity={0.5} />
      <Suspense fallback={<Loader />}>
        <GlobeMesh 
          targetCountry={targetCountry} 
          onAnimationComplete={onAnimationComplete} 
        />
      </Suspense>
      <OrbitControls 
        enableDamping dampingFactor={0.05} enablePan={false} enableZoom={false}
        minDistance={2.5} maxDistance={5} autoRotate={true} autoRotateSpeed={0.4}
      />
    </Canvas>
  );
}

// If you want to use CameraLight, export it as a named export:
export function CameraLight() {
  const lightRef = useRef();
  const { camera } = useThree();

  useFrame(() => {
    if (lightRef.current) {
      lightRef.current.position.copy(camera.position);
      lightRef.current.target.position.set(0, 0, 0);
      lightRef.current.target.updateMatrixWorld();
    }
  });

  return (
    <directionalLight
      ref={lightRef}
      color={0xffffff}
      intensity={2.5}
      position={[0, 0, 5]}
      target={new THREE.Object3D()}
    />
  );
}
