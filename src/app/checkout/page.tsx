import React from 'react';
import Link from 'next/link';
import { FaLock } from 'react-icons/fa';

export default function CheckoutPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-[#094793]">Checkout</h1>
          <div className="flex items-center gap-2 text-green-600">
            <FaLock /> <span className="text-sm font-semibold">Secure Server</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            
            {/* Shipping Info */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-4">1. Shipping Information</h2>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input type="text" className="w-full p-2 border border-gray-300 rounded focus:border-[#f59a11] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input type="text" className="w-full p-2 border border-gray-300 rounded focus:border-[#f59a11] outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input type="text" className="w-full p-2 border border-gray-300 rounded focus:border-[#f59a11] outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                    <input type="text" className="w-full p-2 border border-gray-300 rounded focus:border-[#f59a11] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Postal Code</label>
                    <input type="text" className="w-full p-2 border border-gray-300 rounded focus:border-[#f59a11] outline-none" />
                  </div>
                </div>
              </form>
            </div>

            {/* Payment Info */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-4">2. Payment Method</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 border border-gray-200 rounded cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="payment" defaultChecked className="text-[#f59a11] focus:ring-[#f59a11]" />
                  <span className="font-medium">Credit Card</span>
                </label>
                <label className="flex items-center gap-3 p-3 border border-gray-200 rounded cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="payment" className="text-[#f59a11] focus:ring-[#f59a11]" />
                  <span className="font-medium">PayPal</span>
                </label>
                <label className="flex items-center gap-3 p-3 border border-gray-200 rounded cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="payment" className="text-[#f59a11] focus:ring-[#f59a11]" />
                  <span className="font-medium">Bank Transfer</span>
                </label>
              </div>
            </div>

          </div>

          <div className="md:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-10">
              <h2 className="text-xl font-bold mb-4 border-b pb-4">Order Summary</h2>
              
              <div className="space-y-3 text-sm mb-4">
                <div className="flex justify-between">
                  <span>Pine Nuts (200g) x 1</span>
                  <span>€24.99</span>
                </div>
                <div className="flex justify-between">
                  <span>Saffron Threads (2g) x 2</span>
                  <span>€31.98</span>
                </div>
              </div>
              
              <div className="border-t py-4 space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>€56.97</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>€5.99</span>
                </div>
              </div>

              <div className="flex justify-between items-center border-t py-4 mb-6">
                <span className="font-bold text-lg">Total</span>
                <span className="text-2xl font-black text-[#094793]">€62.96</span>
              </div>

              <button className="w-full py-4 bg-[#2E7D32] hover:bg-[#1B5E20] text-white font-bold rounded transition">
                Place Order
              </button>
              
              <p className="text-xs text-center text-gray-500 mt-4">
                By placing your order, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
