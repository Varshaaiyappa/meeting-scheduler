import { Booking } from './types';

// In-memory storage for demo purposes
// In production, use a proper database like PostgreSQL, MongoDB, etc.
class BookingStore {
  private bookings: Booking[] = [];

  add(booking: Booking): void {
    this.bookings.push(booking);
  }

  findById(id: string): Booking | undefined {
    return this.bookings.find(b => b.id === id);
  }

  getAll(): Booking[] {
    return [...this.bookings];
  }

  remove(id: string): boolean {
    const index = this.bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      this.bookings.splice(index, 1);
      return true;
    }
    return false;
  }
}

export const bookingStore = new BookingStore();