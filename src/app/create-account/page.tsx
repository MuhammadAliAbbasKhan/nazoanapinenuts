import React from 'react';
import Link from 'next/link';

export default function CreateAccountPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 min-h-[60vh]">
      <h1 className="text-3xl font-bold text-center text-[#094793] mb-8">Create Account</h1>
      <div className="bg-gray-50 p-10 rounded-lg border border-gray-200 shadow-sm">
        <form>
          <div className="mb-5 flex flex-col md:flex-row gap-5">
            <div className="flex-1">
              <label className="block mb-2 font-semibold text-gray-700">First Name</label>
              <input type="text" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" />
            </div>
            <div className="flex-1">
              <label className="block mb-2 font-semibold text-gray-700">Last Name</label>
              <input type="text" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" />
            </div>
          </div>
          <div className="mb-5">
            <label className="block mb-2 font-semibold text-gray-700">Email Address</label>
            <input type="email" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" />
          </div>
          <div className="mb-6">
            <label className="block mb-2 font-semibold text-gray-700">Password</label>
            <input type="password" className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:border-[#f59a11]" />
          </div>
          <button className="w-full p-3.5 bg-[#f59a11] hover:bg-[#d8860c] text-white rounded font-bold text-base transition-colors">
            Create Account
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account? <Link href="/sign-in" className="text-[#094793] font-semibold hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
