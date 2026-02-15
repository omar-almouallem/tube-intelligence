'use client';
import React from 'react';
import { Circle } from 'rc-progress';

export default function GoalsCard() {
  const goals = [
    { title: 'Running', current: 70, total: 80, color: '#4B9EFF' },
    { title: 'Sleeping', current: 50, total: 80, color: '#F4B63D' },
    { title: 'Weight Loss', current: 60, total: 100, color: '#F26B6B' },
  ];

  return (
    <div className="bg-white p-5 rounded-3xl shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Your Goals</h2>

      <div className="flex flex-col gap-5">
        {goals.map((g, i) => (
          <div key={i} className="flex items-center justify-between">
            <div>
              <p className="font-medium">{g.title}</p>
              <p className="text-gray-500 text-sm">
                {g.current}/{g.total}
              </p>
            </div>

            <Circle
              percent={(g.current / g.total) * 100}
              strokeWidth={8}
              trailWidth={8}
              strokeColor={g.color}
              trailColor="#f0f0f0"
              className="w-12 h-12"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
