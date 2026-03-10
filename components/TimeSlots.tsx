'use client';

import { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { TimeSlot } from '@/lib/types';
import { convertTimeToTimezone } from '@/lib/timezones';
import { cn } from '@/lib/utils';

interface TimeSlotsProps {
  slots: TimeSlot[];
  selectedTimezone: string;
  timezoneOffset: number;
  onSlotSelect: (time: string) => void;
  loading?: boolean;
}

export default function TimeSlots({ 
  slots, 
  selectedTimezone, 
  timezoneOffset, 
  onSlotSelect,
  loading = false 
}: TimeSlotsProps) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const handleSlotClick = (time: string) => {
    if (loading) return;
    setSelectedSlot(time);
    onSlotSelect(time);
  };

  const handleKeyDown = (event: React.KeyboardEvent, time: string, available: boolean) => {
    if ((event.key === 'Enter' || event.key === ' ') && available && !loading) {
      event.preventDefault();
      handleSlotClick(time);
    }
  };

  const convertedSlots = slots.map(slot => ({
    ...slot,
    displayTime: convertTimeToTimezone(slot.time, 5.5, timezoneOffset),
  }));

  if (loading) {
    return (
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Available Time Slots</CardTitle>
          <p className="text-gray-600 mt-2">Loading available times...</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {Array.from({ length: 12 }).map((_, index) => (
              <div
                key={index}
                className="h-12 bg-gray-200 rounded-lg animate-pulse"
              />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle>Available Time Slots</CardTitle>
        <p className="text-gray-600 mt-2">
          Showing times in <span className="font-semibold text-indigo-600">{selectedTimezone}</span>
        </p>
      </CardHeader>
      
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 max-h-96 overflow-y-auto">
          {convertedSlots.map((slot, index) => {
            const isSelected = selectedSlot === slots[index].time;
            
            return (
              <button
                key={index}
                onClick={() => handleSlotClick(slots[index].time)}
                onKeyDown={(e) => handleKeyDown(e, slots[index].time, slot.available)}
                disabled={!slot.available}
                aria-label={`${slot.available ? 'Available' : 'Unavailable'} time slot: ${slot.displayTime}`}
                aria-pressed={isSelected}
                className={cn(
                  'py-3 px-4 rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2',
                  {
                    'bg-gray-100 text-gray-400 cursor-not-allowed': !slot.available,
                    'bg-indigo-600 text-white shadow-lg scale-105 ring-2 ring-indigo-200': isSelected,
                    'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:scale-105 cursor-pointer hover:shadow-md': slot.available && !isSelected
                  }
                )}
              >
                {slot.displayTime}
              </button>
            );
          })}
        </div>

        {convertedSlots.filter(slot => slot.available).length === 0 && (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">
              <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-gray-600">No available time slots for this date</p>
            <p className="text-sm text-gray-500 mt-1">Please select a different date</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
