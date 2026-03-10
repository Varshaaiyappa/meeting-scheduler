'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import TimeSlots from '@/components/TimeSlots';
import TimezoneSelector from '@/components/TimezoneSelector';
import Button from '@/components/ui/Button';
import { generateTimeSlots } from '@/lib/generateSlots';
import { TIMEZONES } from '@/lib/timezones';
import { formatDate } from '@/lib/utils';

function SelectTimeContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const date = searchParams.get('date');
  
  const [selectedTimezone, setSelectedTimezone] = useState('UTC+05:30');
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [slots, setSlots] = useState(generateTimeSlots());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!date) {
      router.push('/');
      return;
    }
    
    // Simulate loading time slots
    setLoading(true);
    const timer = setTimeout(() => {
      setSlots(generateTimeSlots());
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [date, router]);

  const handleSlotSelect = (time: string) => {
    setSelectedTime(time);
  };

  const handleContinue = () => {
    if (selectedTime && date) {
      router.push(`/booking?date=${date}&time=${selectedTime}&timezone=${selectedTimezone}`);
    }
  };

  const handleBack = () => {
    router.push('/');
  };

  const timezoneOffset = TIMEZONES.find(tz => tz.value === selectedTimezone)?.offset || 5.5;

  if (!date) return null;

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <Button
            variant="ghost"
            onClick={handleBack}
            className="mb-4 text-indigo-600 hover:text-indigo-700"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Calendar
          </Button>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Select a Time
          </h1>
          <p className="text-lg text-gray-600">
            {formatDate(date)}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {/* Timezone Selector */}
          <div className="lg:col-span-1">
            <TimezoneSelector 
              selectedTimezone={selectedTimezone}
              onTimezoneChange={setSelectedTimezone}
            />
          </div>
          
          {/* Time Slots */}
          <div className="lg:col-span-3">
            <TimeSlots 
              slots={slots}
              selectedTimezone={selectedTimezone}
              timezoneOffset={timezoneOffset}
              onSlotSelect={handleSlotSelect}
              loading={loading}
            />
          </div>
        </div>

        {/* Continue Button */}
        {selectedTime && !loading && (
          <div className="text-center mt-8">
            <Button
              size="lg"
              onClick={handleContinue}
              className="px-8"
            >
              Continue to Booking
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}

export default function SelectTime() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading available times...</p>
        </div>
      </div>
    }>
      <SelectTimeContent />
    </Suspense>
  );
}
