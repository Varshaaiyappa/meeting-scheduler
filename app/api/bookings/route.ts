import { NextRequest, NextResponse } from 'next/server';
import { Booking } from '@/lib/types';
import { sendConfirmationEmail } from '@/lib/email';
import { bookingStore } from '@/lib/bookingStore';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, date, time, timezone } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !date || !time || !timezone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Generate booking ID
    const id = `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // Generate Google Meet link placeholder
    const meetingLink = `https://meet.google.com/placeholder-${id.slice(-8)}`;

    // Create booking
    const booking: Booking = {
      id,
      firstName,
      lastName,
      email,
      date,
      time,
      timezone,
      meetingLink,
      createdAt: new Date(),
    };

    // Store booking
    bookingStore.add(booking);

    // Send confirmation email
    try {
      await sendConfirmationEmail(booking);
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
      // Don't fail the booking if email fails
    }

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error('Booking creation error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(bookingStore.getAll());
}