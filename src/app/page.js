"use client";
import React from 'react';
import Image from 'next/image';

function HomePage() {
  return (
    <div className="flex flex-col bg-white text-gray-800">

      {/* === Hero Section === */}
      <div className="flex flex-col md:flex-row items-center justify-between p-10">
        <div className="md:w-1/2">
          <h1 className="text-5xl font-extrabold text-amber-800 mb-6 leading-snug">
            Be the reason someone <br /> lives another day.
          </h1>
          <p className="text-lg text-amber-700 font-medium mb-4">
            Join our mission to save lives —
            <span className="ml-2 text-red-600 font-bold">Donate Blood</span>
          </p>
          <p className="text-base text-gray-700 mb-6 max-w-md">
            Every drop counts. Your blood donation can help accident victims, surgery patients, and those fighting diseases. It's safe, simple, and saves lives.
          </p>
          <button className="px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition duration-300">
            Become a Donor
          </button>
        </div>

        <div className="md:w-1/2 mt-10 md:mt-0">
          <Image
            src="/assets/hero-image.png"
            width={600}
            height={400}
            alt="Hero"
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* === Info Section === */}
      <div className="flex flex-col md:flex-row items-center justify-between p-10 bg-amber-50">
        <div className="md:w-1/2 mb-6 md:mb-0">
          <h2 className="text-4xl font-extrabold text-amber-800 mb-4">
            Blood <br /> Donation
          </h2>
          <h3 className="text-2xl font-bold text-amber-700 mb-4">
            Share life. Share love. Donate blood.
          </h3>
          <p className="text-base text-gray-700 max-w-md">
            Whether it’s a friend, a stranger, or a child in need — your blood can be their hope. Become a part of a life-saving movement.
          </p>
        </div>

        <div className="md:w-1/2">
          <Image
            src="/assets/all1.png"
            width={600}
            height={400}
            alt="Donate Blood Illustration"
            className="w-full h-auto"
          />
        </div>
      </div>

      {/* === Step-by-Step Process Section === */}
      <div className="p-10 text-center bg-white">
        <h2 className="text-3xl font-bold text-amber-800 mb-6">How It Works</h2>
        <div className="flex flex-col md:flex-row justify-around gap-8">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-red-600 mb-2">1. Register</h3>
            <p className="text-gray-700">Sign up as a donor. It only takes a minute to make a lifetime of impact.</p>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-red-600 mb-2">2. Donate</h3>
            <p className="text-gray-700">Visit our nearest center. The process is quick, safe, and guided by professionals.</p>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-red-600 mb-2">3. Save Lives</h3>
            <p className="text-gray-700">Your donation helps save patients in critical need — from infants to elders.</p>
          </div>
        </div>
      </div>

      {/* === Animation Style === */}
      <style jsx>{`
        @keyframes fadeLoop {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
        .animate-fadeLoop {
          animation: fadeLoop 3s infinite;
        }
      `}</style>
    </div>
  );
}

export default HomePage;
