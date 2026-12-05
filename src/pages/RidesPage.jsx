import React, { useState, useEffect } from "react";
import axios from "axios";

// Dynamically import all logos from assets
const imageModules = import.meta.glob("../assets/images/logos/**/*.{svg,png,jpg,jpeg}", { eager: true });

// Build a logo map: { "uber.png": "/src/assets/images/logos/uber.png", ... }
const logoMap = Object.keys(imageModules).reduce((acc, path) => {
  const fileName = path.split("/").pop(); // get file name (e.g. uber.png)
  acc[fileName] = imageModules[path].default || imageModules[path];
  return acc;
}, {});

// --- Card Component ---
const ProviderCard = ({ provider }) => {
  const logoUrl = logoMap[provider.logo] || `https://placehold.co/200x80?text=${provider.provider}`;
  return (
    <a
      href={provider.websiteUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition-transform duration-300 flex flex-col items-center justify-center text-center"
    >
      <img
        src={logoUrl}
        alt={`${provider.provider} Logo`}
        className="h-36 w-auto object-contain mb-6"
      />
      <h2 className="text-xl font-semibold text-gray-800 flex-grow">{provider.provider}</h2>
      {/* Always visible link */}
      <p className="text-blue-600 font-medium mt-3">Book Now →</p>
    </a>
  );
};


// Skeleton loading card
const SkeletonCard = () => (
  <div className="bg-white p-6 rounded-lg shadow-md border-8 border-gray-400">
    <div className="animate-pulse flex flex-col items-center">
      <div className="bg-gray-300 rounded h-36 w-3/4 mb-6"></div>
      <div className="bg-gray-300 rounded h-6 w-1/2"></div>
    </div>
  </div>
);

// --- Main Page ---
const RidesPage = () => {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProviders = async () => {
      try {
        const { data } = await axios.get("/api/rides");
        if (Array.isArray(data)) {
          // Deduplicate by provider name
          const uniqueProviders = data.filter(
            (p, i, self) => i === self.findIndex(other => other.provider === p.provider)
          );
          setProviders(uniqueProviders);
        } else {
          throw new Error("Invalid data format from API");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to fetch ride providers. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchProviders();
  }, []);

  const renderContent = () => {
    if (loading) return Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />);
    if (error)
      return (
        <div className="col-span-full text-center bg-red-100 text-red-700 p-4 rounded-lg">
          <p className="font-bold">An Error Occurred</p>
          <p>{error}</p>
        </div>
      );
    if (providers.length > 0) return providers.map(p => <ProviderCard key={p._id} provider={p} />);
    return <p className="col-span-full text-center text-gray-500">No ride providers are available.</p>;
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto p-4 sm:p-6 md:p-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Book a Ride</h1>
          <p className="text-lg text-gray-600">Choose your preferred ride-hailing service.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{renderContent()}</div>
      </div>
    </div>
  );
};

export default RidesPage;
