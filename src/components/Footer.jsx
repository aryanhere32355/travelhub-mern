import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center md:text-left">
        
        {/* Logo & About */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">TravelHub</h2>
          <p>
            Your one-stop platform for flights, hotels, food, rides, tickets, and unforgettable trips.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/tickets" className="hover:text-white">Tickets</a></li>
            <li><a href="/tripwizard" className="hover:text-white">TripWizard</a></li>
            <li><a href="/about" className="hover:text-white">About</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
          <p className="mb-4">Subscribe for latest travel deals & updates.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-l-lg w-full text-black"
            />
            <button className="px-4 py-2 bg-blue-600 rounded-r-lg text-white hover:bg-blue-700">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <p className="text-center text-gray-500 mt-10 text-sm">
        © {new Date().getFullYear()} TravelHub. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
