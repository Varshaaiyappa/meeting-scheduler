'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, Suspense } from 'react';
import BookingForm from '@/components/BookingForm';
import Button from '@/components/ui/Button';

interface BookingFormData {
  firstName: string;
  lastName: string;
  email: string;
}

function BookingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const date = searchParams.get('date');
  const time = searchParams.get('time');
  const timezone = searchParams.get('timezone');

  useEffect(() => {
    if (!date || !time || !timezone) {
      router.push('/');
    }
  }, [date, time, timezone, router]);

  const handleSubmit = async (data: BookingFormData) => {
    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          date,
          time,
          timezone,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create booking');
      }

      const booking = await response.json();
      router.push(`/confirmation?id=${booking.id}`);
    } catch (error) {
      console.error('Booking error:', error);
      throw error; // Re-throw to be handled by BookingForm
    }
  };

  const handleBack = () => {
    router.push(`/select-time?date=${date}`);
  };

  if (!date || !time || !timezone) return null;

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
            Back to Time Selection
          </Button>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Complete Your Booking
          </h1>
          <p className="text-lg text-gray-600">
            Almost there! Just fill in your details to confirm your meeting.
          </p>
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          <BookingForm
            date={date}
            time={time}
            timezone={timezone}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </main>
  );
}

export default function Booking() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading booking form...</p>
        </div>
      </div>
    }>
      <BookingContent />
    </Suspense>
  );
}