'use client';

import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { TIMEZONES } from '@/lib/timezones';

interface TimezoneSelectorProps {
  selectedTimezone: string;
  onTimezoneChange: (timezone: string) => void;
}

export default function TimezoneSelector({ selectedTimezone, onTimezoneChange }: TimezoneSelectorProps) {
  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle className="text-lg">Timezone</CardTitle>
        <p className="text-gray-600 text-sm mt-1">Select your preferred timezone</p>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <label htmlFor="timezone-select" className="sr-only">
            Select timezone
          </label>
          <select
            id="timezone-select"
            value={selectedTimezone}
            onChange={(e) => onTimezoneChange(e.target.value)}
            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 appearance-none cursor-pointer hover:border-gray-400"
            aria-label="Select timezone for meeting"
          >
            {TIMEZONES.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        
        <div className="mt-3 p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center gap-2 text-sm text-blue-700">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Times will be converted to your selected timezone</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
