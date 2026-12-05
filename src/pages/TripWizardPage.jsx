import React from "react";
import { Map, Compass, Star } from "lucide-react";

const TripWizardPage = () => (
  <div className="min-h-screen bg-gray-50 py-20 px-4">
    <div className="max-w-5xl mx-auto text-center">
      <h1 className="text-5xl font-bold mb-8">TripWizard</h1>
      <p className="text-lg text-gray-600 mb-12">
        Plan your trips effortlessly with personalized suggestions, smart itineraries, and AI-powered travel tips.
      </p>

      <div className="grid md:grid-cols-3 gap-10 text-left">
        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
          <Map className="w-12 h-12 text-blue-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Smart Routes</h3>
          <p className="text-gray-600">
            Get optimized routes for your journey, covering all must-visit spots.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
          <Compass className="w-12 h-12 text-green-600 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Personalized Itinerary</h3>
          <p className="text-gray-600">
            Tailored travel plans based on your preferences and schedule.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
          <Star className="w-12 h-12 text-yellow-500 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Hidden Gems</h3>
          <p className="text-gray-600">
            Discover unique experiences and offbeat attractions.
          </p>
        </div>
      </div>

      <button className="mt-12 px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
        Start Planning
      </button>
    </div>
  </div>
);

export default TripWizardPage;
