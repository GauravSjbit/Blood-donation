'use client';
import React, { useState } from 'react';
import Image from 'next/image';

function Signup() {
  const [donor, setdonor] = useState(false);
  const toggle = (value) => {
    setdonor(value);
  }
  console.log(donor);
  return (
    <div className="flex flex-col md:flex-row items-center shadow-lg mx-auto max-w-4xl rounded-xl bg-white text-black  p-8 m-6">

      {/* Left side: Signup Illustration */}
      <div className="md:w-1/2 hidden md:block">
        <Image
          src="/assets/all.jpg"
          width={400}
          height={400}
          alt="Signup illustration"
          className="object-cover rounded-lg"
        />
      </div>

      {/* Right side: Signup Form */}
      <div className="md:w-1/2 w-full px-4">
        <h1 className="text-3xl font-extrabold text-amber-700 text-center mb-6">
          Sign Up
        </h1>

        <form className="space-y-5 text-black  ">

          <div className="flex flex-col">
            <label htmlFor="fullname" className="mb-1 font-semibold">
              Full Name <span className='text-red-500'>*</span>
            </label>
            <input
              type="text"
              id="fullname"
              name="fullname"
              placeholder="Enter your full name"
              className="w-full border border-gray-300 dark:border-gray-700 bg-white   rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="email" className="mb-1 font-semibold">
              Email <span className='text-red-500'>*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 dark:border-gray-700 bg-white  rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="phone" className="mb-1 font-semibold">
              Phone <span className='text-red-500'>*</span>
            </label>
            <input
              type="text"
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              className="w-full border border-gray-300 dark:border-gray-700 bg-white   rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="password" className="mb-1 font-semibold">
              Password <span className='text-red-500'>*</span>
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 dark:border-gray-700 bg-white   rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          {/* Optional Confirm Password */}
          {/* <div className="flex flex-col">
            <label htmlFor="cpassword" className="mb-1 font-semibold">
              Confirm Password
            </label>
            <input
              type="password"
              id="cpassword"
              name="cpassword"
              placeholder="Confirm your password"
              className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div> */}

          <div className="flex flex-col">
            <label className="mb-1 font-semibold">Role <span className='text-red-500'>*</span></label>
            <div className="flex items-center gap-6">
              <label htmlFor="donor" className="flex items-center gap-2">
                <input
                  type="radio"
                  id="donor"
                  name="role"
                  value="true"
                  onClick={() => toggle(true)}
                  className="accent-amber-600"
                />
                <span>Donor</span>
              </label>
              <label htmlFor="recipient" className="flex items-center gap-2">
                <input
                  type="radio"
                  id="recipient"
                  name="role"
                  value="false"
                  className="accent-amber-600"
                  onClick={() => toggle(false)}
                />
                <span>Recipient</span>
              </label>
            </div>
          </div>
          {
            donor && (
              <div className=''>
                <div className="flex flex-col">
                  <label htmlFor="blood_group" className="mb-1 font-semibold">
                    Blood Group <span className='text-red-500'>*</span>
                  </label>
                  {/* <input
                    type="text"
                    id="blood_group"
                    name="blood_group"
                    placeholder="Enter your blood group"
                    className="w-full border border-gray-300 dark:border-gray-700 bg-white   rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  /> */}
                  <select name="blood_group" id="blood_group" className='w-full border border-gray-300 dark:border-gray-700 bg-white   rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600'>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
                <div className="flex flex-col mt-2">
                  <label htmlFor="availabilty" className="mb-1 font-semibold">
                    Availability
                  </label>
                  <label className="inline-flex items-center cursor-pointer">
                    <input type="checkbox" value="" className="sr-only peer" />
                    <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <div className="flex flex-col mt-2">
                  <label htmlFor="date" className="mb-1 font-semibold">
                    Last Donation Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    placeholder="Enter Last Donation Date"
                    className="w-full border border-gray-300 dark:border-gray-700 bg-white   rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>
                <div className="flex flex-col mt-2">
                  <label htmlFor="idproof" className="mb-1 font-semibold">
                    ID Proof Upload
                  </label>
                  <input
                    type="file"
                    id="idproof"
                    name="idproof"
                    placeholder="Enter your Id proof"
                    className="w-full border border-gray-300 dark:border-gray-700 bg-white   rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
                  />
                </div>
              </div>


            )
          }
          <div className="flex flex-col">
            <label htmlFor="location" className="mb-1 font-semibold">
              Location <span className='text-red-500'>*</span>
            </label>
            <input
              type="text"
              id="location"
              name="location"
              placeholder="Enter your location"
              className="w-full border border-gray-300 dark:border-gray-700 bg-white   rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <button
            type="submit"
            aria-label="Submit signup form"
            className="w-full bg-amber-600 hover:bg-amber-800 text-white font-semibold py-2 px-4 rounded transition duration-300"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
