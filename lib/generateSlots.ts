import { TimeSlot } from './types';

export function generateTimeSlots(): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const startHour = 9; // 9 AM
  const endHour = 17; // 5 PM
  
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += 15) {
      const timeString = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
      
      // Randomly make some slots unavailable for demo purposes
      const available = Math.random() > 0.3;
      
      slots.push({
        time: timeString,
        available
      });
    }
  }
  
  return slots;
}