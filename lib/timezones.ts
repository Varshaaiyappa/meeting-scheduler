import { Timezone } from './types';

export const TIMEZONES: Timezone[] = [
  { value: 'UTC+05:00', label: 'UTC+05:00 (Pakistan)', offset: 5.0 },
  { value: 'UTC+05:30', label: 'UTC+05:30 (India)', offset: 5.5 },
  { value: 'UTC+06:00', label: 'UTC+06:00 (Bangladesh)', offset: 6.0 },
  { value: 'UTC+07:00', label: 'UTC+07:00 (Thailand)', offset: 7.0 },
];

export function convertTimeToTimezone(time: string, fromOffset: number, toOffset: number): string {
  const [hours, minutes] = time.split(':').map(Number);
  const totalMinutes = hours * 60 + minutes;
  
  // Convert to UTC first, then to target timezone
  const utcMinutes = totalMinutes - (fromOffset * 60);
  const targetMinutes = utcMinutes + (toOffset * 60);
  
  // Handle day overflow/underflow
  const adjustedMinutes = ((targetMinutes % (24 * 60)) + (24 * 60)) % (24 * 60);
  
  const newHours = Math.floor(adjustedMinutes / 60);
  const newMins = adjustedMinutes % 60;
  
  return `${String(newHours).padStart(2, '0')}:${String(newMins).padStart(2, '0')}`;
}