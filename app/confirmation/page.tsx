'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import confetti from 'canvas-confetti';
import { Booking } from '@/lib/types';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const bookingId = searchParams.get('id');
  
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!bookingId) {
      router.push('/');
      return;
    }

    const fetchBooking = async () => {
      try {
        const response = await fetch(`/api/bookings/${bookingId}`);
        if (response.ok) {
          const data = await response.json();
          setBooking(data);
        }
      } catch (error) {
        console.error('Error fetching booking:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();

    // Trigger confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#4F46E5', '#7C3AED', '#EC4899'],
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#4F46E5', '#7C3AED', '#EC4899'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, [bookingId, router]);

  const formatDateLocal = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <Card className="p-8">
          <div className="flex items-center justify-center space-x-2">
            <svg className="animate-spin h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span className="text-lg text-gray-600">Loading your confirmation...</span>
          </div>
        </Card>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <Card className="p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Booking Not Found</h1>
          <p className="text-gray-600 mb-6">We couldn't find the booking you're looking for.</p>
          <Button onClick={() => router.push('/')}>
            Schedule a New Meeting
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Card variant="elevated" className="overflow-hidden">
          <CardHeader className="text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <CardTitle className="text-white text-4xl mb-2">
              Meeting Confirmed! 🎉
            </CardTitle>
            <p className="text-indigo-100 text-lg">
              Your meeting has been successfully scheduled
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            <Card variant="outlined" className="bg-indigo-50 border-indigo-200">
              <CardHeader className="pb-2">
                <h2 className="text-xl font-bold text-indigo-900">Meeting Summary</h2>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid gap-4">
                  <div className="flex justify-between items-center py-2 border-b border-indigo-200 last:border-b-0">
                    <span className="text-sm font-medium text-indigo-700">Attendee</span>
                    <span className="text-gray-900 font-medium">{booking.firstName} {booking.lastName}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-indigo-200 last:border-b-0">
                    <span className="text-sm font-medium text-indigo-700">Email</span>
                    <span className="text-gray-900">{booking.email}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-indigo-200 last:border-b-0">
                    <span className="text-sm font-medium text-indigo-700">Date</span>
                    <span className="text-gray-900 font-medium">{formatDateLocal(booking.date)}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-indigo-200 last:border-b-0">
                    <span className="text-sm font-medium text-indigo-700">Time</span>
                    <span className="text-gray-900 font-medium">{booking.time} ({booking.timezone})</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-indigo-200 last:border-b-0">
                    <span className="text-sm font-medium text-indigo-700">Meeting Type</span>
                    <span className="text-gray-900">Google Meet</span>
                  </div>
                  <div className="flex flex-col space-y-2 py-2">
                    <span className="text-sm font-medium text-indigo-700">Meeting Link</span>
                    <a 
                      href={booking.meetingLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-700 underline break-all text-sm bg-white p-2 rounded border"
                    >
                      {booking.meetingLink}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardContent className="flex items-center space-x-3 py-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-green-800">
                    <strong>Confirmation email sent!</strong>
                  </p>
                  <p className="text-xs text-green-700">
                    Check your inbox at {booking.email}
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button 
                onClick={() => router.push('/')}
                className="flex-1"
                size="lg"
              >
                Schedule Another Meeting
              </Button>
              <Button 
                variant="outline"
                onClick={() => window.open(booking.meetingLink, '_blank')}
                className="flex-1"
                size="lg"
              >
                Join Meeting
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default function Confirmation() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <Card className="p-8">
          <div className="flex items-center justify-center space-x-2">
            <svg className="animate-spin h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span className="text-lg text-gray-600">Loading your confirmation...</span>
          </div>
        </Card>
      </div>
    }>
      <ConfirmationContent />
    </Suspense>
  );
}
