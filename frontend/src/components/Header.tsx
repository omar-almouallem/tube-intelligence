// components/DashboardHeader.tsx

import Image from 'next/image';
import { Bell } from 'lucide-react';

export default function DashboardHeader() {
  return (
    <div className="mb-8 w-full">
      {/* Section Title */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-gray-500 text-sm">Good Morning</p>
          <h1 className="text-3xl font-semibold tracking-tight">
            Welcome Back 🎉
          </h1>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <button className="relative p-3 bg-white shadow-sm rounded-xl hover:bg-gray-50 transition">
            <Bell className="text-gray-500" size={20} />
          </button>

          <button className="bg-orange-500 text-white px-5 py-2 rounded-xl font-medium shadow-md hover:bg-orange-600 transition">
            Subscribe
          </button>

          <Image
            src="/user.jpg"
            alt="profile"
            width={44}
            height={44}
            className="rounded-full border"
          />
        </div>
      </div>

      {/* Cover Card */}
      <div className="w-full bg-white p-4 rounded-3xl shadow-sm flex items-center overflow-hidden">
        <div className="flex-1">
          <h2 className="text-lg font-semibold mb-1">
            Track Your Daily Activities
          </h2>
          <p className="text-gray-500 text-sm leading-snug max-w-md">
            Welcome to your personalized fitness tracker dashboard. Whether you
            want to lose weight, gain muscle, or improve your wellness — we got
            you!
          </p>
        </div>

        <div className="w-52 h-28 rounded-2xl overflow-hidden ml-6">
          <Image
            src="/cover.jpg"
            alt="cover"
            width={300}
            height={150}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
