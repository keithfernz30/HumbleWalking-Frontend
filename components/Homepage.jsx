import React, { useState } from 'react';
import Globe from './globe';

const universityData = {
  "Australia": [
    { name: "The University of Melbourne", link: "/universities/australia" },
    { name: "Monash University", link: "/universities/australia" },
    { name: "The University of Sydney", link: "/universities/australia" }
  ],
  "United States": [
    { name: "Harvard University", link: "/universities/united-states" },
    { name: "Stanford University", link: "/universities/united-states" },
    { name: "MIT", link: "/universities/united-states" }
  ],
  "Canada": [
    { name: "University of Toronto", link: "/universities/canada" },
    { name: "McGill University", link: "/universities/canada" },
  ],
  "France": [
    { name: "PSL University", link: "/universities/france" },
    { name: "Sorbonne University", link: "/universities/france" },
  ]
};

const countries = [
  "United States", "United Kingdom", "Canada", "Australia",
  "Germany", "France", "Ireland", "Japan", "Singapore",
  "Italy", "Netherlands", "New Zealand", "South Korea",
  "Spain", "Sweden"
];

export default function HomePage() {
  const [targetCountry, setTargetCountry] = useState(null);
  const [isCardVisible, setIsCardVisible] = useState(false);
  const [universities, setUniversities] = useState([]);

  const handleCountryClick = (country) => {
    setIsCardVisible(false);
    setTargetCountry(country);
  };

  const onGlobeAnimationComplete = () => {
    const countryKey = targetCountry?.toLowerCase().replace(/ /g, '-');
    const countryUnis = universityData[targetCountry] || [{ name: "University data coming soon...", link: `/universities/${countryKey}` }];
    setUniversities(countryUnis);
    setIsCardVisible(true);
  };

  return (
    <div className="min-h-screen w-full bg-white flex flex-col justify-center items-center text-center p-4 relative overflow-hidden">
      
      <div className="w-full max-w-5xl flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">Which is your dream country?</h2>
        <p className="text-lg mt-2 text-gray-600">Explore study destinations and find your perfect match</p>

        <div className="w-full h-[350px] md:h-[450px] my-4 relative cursor-grab active:cursor-grabbing">
          <Globe 
            targetCountry={targetCountry} 
            onAnimationComplete={onGlobeAnimationComplete} 
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl">
          {countries.map((country) => (
            <button
              key={country}
              onClick={() => handleCountryClick(country)}
              className="bg-white text-gray-700 px-5 py-2 rounded-full border border-gray-300 transition-all duration-300 ease-in-out shadow-sm transform hover:scale-105 hover:bg-blue-600 hover:text-white hover:border-blue-700 text-sm"
            >
              {country}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`absolute bottom-5 md:bottom-10 bg-white p-6 rounded-xl shadow-2xl w-11/12 max-w-md transition-all duration-500 ease-in-out transform
          ${isCardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-left">{targetCountry} Universities</h3>
          <button onClick={() => setIsCardVisible(false)} className="text-gray-500 hover:text-gray-800">×</button>
        </div>
        <ul className="text-left space-y-3">
          {universities.map((uni) => (
            <li key={uni.name} className="text-gray-700">
              <a href={uni.link} className="hover:text-blue-600 hover:underline">
                {uni.name}
              </a>
            </li>
          ))}
        </ul>
        
        <div className="mt-6 text-right">
            <a 
                href={`/universities/${targetCountry?.toLowerCase().replace(/ /g, '-')}`}
                className="inline-block bg-blue-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
                Learn More →
            </a>
        </div>
      </div>
    </div>
  );
}