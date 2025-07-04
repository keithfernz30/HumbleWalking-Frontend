import React, { useRef, useEffect, Suspense, useState } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture, Text, Billboard } from "@react-three/drei";
import { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useNavigate } from "react-router-dom"; // Add this import
import * as THREE from "three";
import { gsap } from "gsap";

interface CountryCoords {
  lat: number;
  lon: number;
}
interface University {
  name: string;
  link: string;
}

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
const universityData: Record<string, University[]> = {
  "United States": [
    { name: "Harvard University", link: "#" },
    { name: "Stanford University", link: "#" },
    { name: "MIT", link: "#" },
  ],
  "United Kingdom": [
    { name: "University of Oxford", link: "#" },
    { name: "University of Cambridge", link: "#" },
    { name: "Imperial College London", link: "#" },
  ],
  Canada: [
    { name: "University of Toronto", link: "#" },
    { name: "McGill University", link: "#" },
    { name: "University of British Columbia", link: "#" },
  ],
  Australia: [
    { name: "The University of Melbourne", link: "#" },
    { name: "Monash University", link: "#" },
    { name: "The University of Sydney", link: "#" },
  ],
  Germany: [
    { name: "LMU Munich", link: "#" },
    { name: "Technical University of Munich", link: "#" },
    { name: "Heidelberg University", link: "#" },
  ],
  France: [
    { name: "PSL University", link: "#" },
    { name: "Sorbonne University", link: "#" },
    { name: "École Polytechnique", link: "#" },
  ],
  Ireland: [
    { name: "Trinity College Dublin", link: "#" },
    { name: "University College Dublin", link: "#" },
    { name: "University College Cork", link: "#" },
  ],
  Japan: [
    { name: "The University of Tokyo", link: "#" },
    { name: "Kyoto University", link: "#" },
    { name: "Osaka University", link: "#" },
  ],
  Singapore: [
    { name: "National University of Singapore (NUS)", link: "#" },
    { name: "Nanyang Technological University (NTU)", link: "#" },
    { name: "Singapore Management University (SMU)", link: "#" },
  ],
  Italy: [
    { name: "Sapienza University of Rome", link: "#" },
    { name: "University of Bologna", link: "#" },
    { name: "University of Milan", link: "#" },
  ],
  Netherlands: [
    { name: "Delft University of Technology", link: "#" },
    { name: "University of Amsterdam", link: "#" },
    { name: "Wageningen University", link: "#" },
  ],
  "New Zealand": [
    { name: "The University of Auckland", link: "#" },
    { name: "University of Otago", link: "#" },
    { name: "Victoria University of Wellington", link: "#" },
  ],
  "South Korea": [
    { name: "Seoul National University", link: "#" },
    { name: "KAIST", link: "#" },
    { name: "Korea University", link: "#" },
  ],
  "Spain": [
    { name: "University of Barcelona", link: "#" },
    { name: "Complutense University of Madrid", link: "#" },
    { name: "Autonomous University of Barcelona", link: "#" },
  ],
  Sweden: [
    { name: "Karolinska Institute", link: "#" },
    { name: "Lund University", link: "#" },
    { name: "Uppsala University", link: "#" },
  ],
};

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
const vector3ToLatLon = (vector: THREE.Vector3, radius: number) => {
  const { y } = vector;
  const lat = 90 - (Math.acos(y / radius) * 180) / Math.PI;
  const lon = (Math.atan2(vector.z, -vector.x) * 180) / Math.PI - 180;
  return { lat, lon };
};

function CameraHeadlight() {
  const lightRef = useRef<THREE.DirectionalLight>(null!);
  const { camera } = useThree();
  useFrame(() => {
    lightRef.current.position.copy(camera.position);
    lightRef.current.target.position.set(0, 0, 0);
    lightRef.current.target.updateMatrixWorld();
  });
  return <directionalLight ref={lightRef} intensity={1.5} color={0xffffff} />;
}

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
  const pinRef = useRef<THREE.Object3D>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);
  const texture = useTexture(
    "https://unpkg.com/three-globe/example/img/earth-day.jpg"
  );

  useEffect(() => {
    const controls = controlsRef.current;
    if (controls) controls.autoRotate = !targetCountry;
    if (animationRef.current) animationRef.current.kill();

    if (targetCountry && countryData[targetCountry]) {
      const targetCoords = countryData[targetCountry];
      const startCoords = vector3ToLatLon(
        camera.position,
        camera.position.length()
      );

      let targetLon = targetCoords.lon;
      const lon_distance = Math.abs(targetLon - startCoords.lon);
      if (lon_distance > 180) {
        if (targetLon > startCoords.lon) targetLon -= 360;
        else targetLon += 360;
      }

      const animationProxy = { lat: startCoords.lat, lon: startCoords.lon };

      animationRef.current = gsap.to(animationProxy, {
        lat: targetCoords.lat,
        lon: targetLon,
        duration: 2.5,
        ease: "power3.inOut",
        onUpdate: () => {
          const newPosition = latLonToVector3(
            animationProxy.lat,
            animationProxy.lon,
            3.2
          );
          const progress = animationRef.current!.progress();
          const pullBack = 0.5 * Math.sin(progress * Math.PI);
          newPosition.setLength(3.2 + pullBack);
          camera.position.copy(newPosition);
          camera.lookAt(0, 0, 0);
        },
        onComplete: () => {
          if (controls) controls.enabled = true;
          onAnimationComplete && onAnimationComplete();
        },
      });

      const pinPosition = latLonToVector3(
        targetCoords.lat,
        targetCoords.lon,
        1.05
      );
      if (pinRef.current) {
        pinRef.current.position.copy(pinPosition);
        pinRef.current.visible = true;
      }
      if (controls) controls.enabled = false;
    } else {
      if (pinRef.current) pinRef.current.visible = false;
    }
  }, [targetCountry]);

  return (
    <group scale={1.2}>
      <mesh>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial map={texture} color="white" roughness={0.7} />
      </mesh>
      <Billboard ref={pinRef as any} visible={false}>
        <Text fontSize={0.05} color="red">
          📍
        </Text>
      </Billboard>
    </group>
  );
}

function Loader() {
  return null;
}

export default function Globe() {
  const [selectedCountry, setSelectedCountry] = useState<string | undefined>();
  const [isCardVisible, setIsCardVisible] = useState<boolean>(false);
  const [cardUniversities, setCardUniversities] = useState<University[]>([]);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const navigate = useNavigate(); // Add this hook

  const handleCountryClick = (country: string) => {
    setIsCardVisible(false);
    setSelectedCountry((prevSelected) =>
      prevSelected === country ? undefined : country
    );
  };

  const handleAnimationComplete = () => {
    if (selectedCountry && universityData[selectedCountry]) {
      setCardUniversities(universityData[selectedCountry]);
      setIsCardVisible(true);
    }
  };

  // Add this function to handle Learn More click
  // const handleLearnMoreClick = () => {
  //   if (selectedCountry === "France") {
  //     navigate("/france");
  //   } else if (selectedCountry === "Sweden") {
  //     navigate("/sweden");
  //   } else if (selectedCountry === "United Kingdom") {
  //     navigate("/uk");
  //   } else if (selectedCountry === "United States") {
  //     navigate("/us");
  //   }
  //   else if (selectedCountry === "Germany") {
  //     navigate("/germany");
  //   }
  //   else if (selectedCountry === "Japan") {
  //     navigate("/japan");
  //   }
  //   else if (selectedCountry === "Singapore") {
  //     navigate("/singapore");
  //   }
  //   else if (selectedCountry === "Italy") {
  //     navigate("/italy");
  //   }
  //   else if (selectedCountry === "Netherlands") {
  //     navigate("/netherlands");
  //   }
  //   else if (selectedCountry === "New Zealand") {
  //     navigate("/newzealand");
  //   }
  //   else if (selectedCountry === "South Korea") {
  //     navigate("/southkorea");
  //   }
  //   else if (selectedCountry === "Spain") {
  //     navigate("/spain");
  //   }
  //   else if (selectedCountry === "Ireland") {
  //     navigate("/ireland");
  //   }
  // };
  const countryRoutes: Record<string, string> = {
    France: "/france",
    Sweden: "/sweden",
    "United Kingdom": "/uk",
    "United States": "/us",
    Germany: "/germany",
    Japan: "/japan",
    Singapore: "/singapore",
    Italy: "/italy",
    Netherlands: "/netherlands",
    "New Zealand": "/newzealand",
    "South Korea": "/south-korea",
    Spain: "/spain",
    Ireland: "/ireland",
  };

  const handleLearnMoreClick = () => {



    if (selectedCountry) {
      const route = countryRoutes[selectedCountry];
      if (route) {
        navigate(route);
      }
    }
  };

  return (
    <div className="w-full h-screen bg-white flex flex-col text-center p-4 relative overflow-hidden bg-white dark:bg-gray-900">
      <h2 className="text-4xl md:text-5xl font-bold text-gray-800 pt-0 pb-8 text-gray-900 dark:text-gray-100">
        Which is your dream country?
      </h2>
      <p className="text-lg mt-2 text-gray-600 mb-6">
        Explore study destinations and find your perfect match
      </p>

      <div className="flex flex-col md:flex-row justify-center items-start w-full max-w-6xl mx-auto gap-8 md:gap-12">
        {/* Globe on the left */}
        <div className="w-full md:w-[420px] h-[400px] md:h-[500px] relative cursor-grab active:cursor-grabbing flex-shrink-0">
          <Canvas camera={{ position: [0, 0, 3.5], fov: 60 }}>
            <ambientLight color="#ffffff" intensity={0.6} />
            <CameraHeadlight />
            <Suspense fallback={<Loader />}>
              <GlobeMesh
                targetCountry={selectedCountry}
                onAnimationComplete={handleAnimationComplete}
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

        {/* Buttons on the right */}
        <div className="w-full md:flex-1 flex flex-col items-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 w-full max-w-xl">
            {Object.keys(countryData).map((country) => (
              <button
                key={country}
                onClick={() => handleCountryClick(country)}
                className={`px-5 py-2 rounded-full border transition-all duration-300 ease-in-out shadow-sm transform hover:scale-105 text-sm 
                  ${
                    selectedCountry === country
                      ? "bg-blue-600 text-white border-blue-700 scale-105"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-700"
                  }`}
              >
                {country}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Card popup remains at the bottom, unchanged */}
      <div
        onMouseLeave={() => setIsCardVisible(false)}
        className={`absolute bottom-5 md:bottom-10 bg-white p-6 rounded-xl shadow-2xl w-11/12 max-w-md transition-all duration-300 ease-in-out transform
          ${
            isCardVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10 pointer-events-none"
          }`}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-left">
            {selectedCountry} Universities
          </h3>
          <button
            onClick={() => setIsCardVisible(false)}
            className="text-gray-500 hover:text-gray-800"
          >
            ×
          </button>
        </div>
        <ul className="text-left space-y-3">
          {cardUniversities.map((uni) => (
            <li key={uni.name} className="text-gray-700">
              <a
                href={uni.link}
                className="hover:text-blue-600 hover:underline"
              >
                {uni.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 text-right">
          <button
            onClick={handleLearnMoreClick}
            className="inline-block bg-gradient-to-r from-black to-blue-800 text-white font-semibold px-5 py-2 rounded-lg transition-colors"
          >
            Learn More →
          </button>
        </div>
      </div>
    </div>
  );
}
