'use client';
import React from 'react';
import { Circle } from 'rc-progress';

export default function MonthlyProgress() {
  const percent = 70;

  return (
    <div className="bg-white p-5 rounded-3xl shadow-sm mt-6">
      <h2 className="text-lg font-semibold mb-4">Monthly Progress</h2>

      <div className="flex flex-col items-center">
        <Circle
          percent={percent}
          strokeWidth={10}
          trailWidth={10}
          strokeColor="#FF6B6B"
          trailColor="#f0f0f0"
          className="w-28 h-28"
        />

        <p className="text-2xl font-semibold mt-3">{percent}%</p>
        <p className="text-gray-500 text-sm text-center mt-1">
          You have achieved {percent}% of your goal this month
        </p>
      </div>
    </div>
  );
}
