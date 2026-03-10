export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface Booking {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  date: string;
  time: string;
  timezone: string;
  meetingLink: string;
  createdAt: Date;
}

export interface Timezone {
  value: string;
  label: string;
  offset: number;
}