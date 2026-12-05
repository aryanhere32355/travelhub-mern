import React from "react";
import { Zap, Shield, Globe, Clock } from "lucide-react";

const AboutPage = () => (
  <div className="min-h-screen bg-gray-50 py-20 px-4">
    <div className="max-w-4xl mx-auto text-center">
      <h1 className="text-5xl font-bold mb-8">Why Choose TravelHub?</h1>
      <p className="text-lg text-gray-600 mb-12">
        At TravelHub, we bring you the most reliable, fast, and secure travel booking experience.
      </p>
      <div className="grid md:grid-cols-2 gap-10 text-left">
        <div className="flex items-start space-x-4">
          <Zap className="text-blue-500 w-8 h-8" />
          <div>
            <h3 className="text-xl font-semibold">Lightning Fast</h3>
            <p className="text-gray-600">Quick bookings and instant confirmations.</p>
          </div>
        </div>
        <div className="flex items-start space-x-4">
          <Shield className="text-green-500 w-8 h-8" />
          <div>
            <h3 className="text-xl font-semibold">Secure</h3>
            <p className="text-gray-600">Top-level encryption for your transactions.</p>
          </div>
        </div>
        <div className="flex items-start space-x-4">
          <Globe className="text-purple-500 w-8 h-8" />
          <div>
            <h3 className="text-xl font-semibold">Global Reach</h3>
            <p className="text-gray-600">Find flights and stays across the world.</p>
          </div>
        </div>
        <div className="flex items-start space-x-4">
          <Clock className="text-orange-500 w-8 h-8" />
          <div>
            <h3 className="text-xl font-semibold">24/7 Support</h3>
            <p className="text-gray-600">We’re here to help whenever you need us.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default AboutPage;
