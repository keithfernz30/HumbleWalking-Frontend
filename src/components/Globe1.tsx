import React, { useRef, useEffect, Suspense, useState } from "react";
import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture, Text, Billboard } from "@react-three/drei";
// import { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useNavigate, Link, useLocation } from "react-router-dom";
import * as THREE from "three";
import { gsap } from "gsap";
import {
  GraduationCap,
  Users,
  Award,
  BookOpen,
  Globe as GlobeIcon,
  Plane,
} from "lucide-react";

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
  Spain: [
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
  controlsRef: React.RefObject<any>;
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
            2.5
          );
          const progress = animationRef.current!.progress();
          const pullBack = 0.5 * Math.sin(progress * Math.PI);
          newPosition.setLength(2.5 + pullBack);
          camera.position.copy(newPosition);
          camera.lookAt(0, 0, 0);
        },
        onComplete: () => {
          if (controls) controls.enabled = true;
          if (onAnimationComplete) onAnimationComplete();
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
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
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
  const controlsRef = useRef<any>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const globeSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (location.hash === '#study-destinations-globe' && globeSectionRef.current) {
     
      setTimeout(() => {
        globeSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100); 
    }
  }, [location.hash]); 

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

  const countryRoutes: Record<string, string> = {
    France: "/france",
    Sweden: "/sweden",
    "United Kingdom": "/uk",
    "United States": "/usa",
    Germany: "/germany",
    Japan: "/japan",
    Singapore: "/singapore",
    Italy: "/italy",
    Netherlands: "/netherlands",
    "New Zealand": "/newzealand",
    "South Korea": "/south-korea",
    Spain: "/spain",
    Ireland: "/ireland",
    Australia: "/australia",
    Canada: "/canada",
  };

  const handleLearnMoreClick = () => {
    if (selectedCountry) {
      const route = countryRoutes[selectedCountry];
      if (route) {
        navigate(route);
      }
    }
  };

  const features = [
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Top Universities",
      description: "Access to world's leading educational institutions",
      color: "from-blue-500 to-indigo-600",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Guidance",
      description: "Personalized support throughout your journey",
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Scholarship Support",
      description: "Assistance with funding and scholarship applications",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Visa Assistance",
      description: "Complete visa processing and documentation help",
      color: "from-yellow-500 to-orange-600",
    },
  ];

  const stats = [
    { number: "15,000+", label: "Students Placed" },
    { number: "50+", label: "Countries" },
    { number: "500+", label: "Universities" },
    { number: "98%", label: "Success Rate" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20">
      {/* Hero Section */}
      <div className="relative pt-20 pb-8">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-10 w-64 h-64 bg-blue-200/30 dark:bg-blue-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-purple-200/30 dark:bg-purple-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-200/30 dark:border-blue-700/30 backdrop-blur-sm mb-6">
              <GlobeIcon className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2" />
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                Explore Global Opportunities
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Which is your{" "}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                dream country?
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Explore study destinations around the world and find your perfect
              match for international education
            </p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center p-6 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 hover:shadow-lg transition-all duration-300"
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Globe Section */}
          
          <div 
          id="study-destinations-globe" 
            ref={globeSectionRef} 
            className="bg-white/40 dark:bg-gray-800/40 backdrop-blur-sm rounded-3xl border border-gray-200/50 dark:border-gray-700/50 p-8 mb-12">
            <div className="w-full h-[400px] md:h-[500px] relative cursor-grab active:cursor-grabbing rounded-2xl overflow-hidden">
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

            {/* Country Buttons */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-4 mt-8">
              {Object.keys(countryData).map((country) => (
                <button
                  key={country}
                  onClick={() => handleCountryClick(country)}
                  className={`px-5 py-2 rounded-full border transition-all duration-300 ease-in-out shadow-sm transform hover:scale-105 text-sm font-medium
                    ${
                      selectedCountry === country
                        ? "bg-blue-600 text-white border-blue-700 scale-105 shadow-lg"
                        : "bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-blue-600 hover:text-white hover:border-blue-700"
                    }`}
                >
                  {country}
                </button>
              ))}
            </div>
          </div>

          {/* Features Section */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group p-6 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50 hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Get personalized guidance for your study abroad dreams
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
          to="/contact" // This is the target path for your contact page
          className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors inline-flex items-center justify-center" // Added inline-flex, items-center, justify-center for consistent styling
        >
                Book Free Consultation
              </Link>
              <button className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors">
                Download Brochure
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* University Card Popup */}
      <div
        onMouseLeave={() => setIsCardVisible(false)}
        className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-2xl w-11/12 max-w-md transition-all duration-300 ease-in-out z-50 border border-gray-200/50 dark:border-gray-700/50
          ${
            isCardVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10 pointer-events-none"
          }`}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {selectedCountry} Universities
          </h3>
          <button
            onClick={() => setIsCardVisible(false)}
            className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 text-xl"
          >
            ×
          </button>
        </div>
        <ul className="space-y-3 mb-6">
          {cardUniversities.map((uni) => (
            <li key={uni.name} className="text-gray-700 dark:text-gray-300">
              <a
                href={uni.link}
                className="hover:text-blue-600 dark:hover:text-blue-400 hover:underline transition-colors"
              >
                {uni.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="text-right">
          <button
            onClick={handleLearnMoreClick}
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-200"
          >
            Learn More
            <Plane className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
