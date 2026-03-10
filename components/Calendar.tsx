'use client';

import { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { cn } from '@/lib/utils';

interface CalendarProps {
  onDateSelect: (date: string) => void;
}

export default function Calendar({ onDateSelect }: CalendarProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const year = 2026;
  const month = 2; // March (0-indexed)
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  
  const today = new Date(2026, 2, 10); // March 10, 2026
  
  const isWeekend = (date: number) => {
    const day = new Date(year, month, date).getDay();
    return day === 0 || day === 6;
  };
  
  const isPastDate = (date: number) => {
    const checkDate = new Date(year, month, date);
    return checkDate < today;
  };
  
  const handleDateClick = (date: number) => {
    if (isWeekend(date) || isPastDate(date)) return;
    
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
    setSelectedDate(dateStr);
    onDateSelect(dateStr);
  };

  const handleKeyDown = (event: React.KeyboardEvent, date: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleDateClick(date);
    }
  };

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const emptyDays = Array(firstDayOfMonth).fill(null);
  const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  return (
    <Card variant="elevated" className="max-w-md mx-auto">
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          March 2026
        </CardTitle>
        <p className="text-gray-600 mt-2">Select an available date for your meeting</p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {days.map(day => (
            <div key={day} className="text-center text-xs font-semibold text-gray-500 py-2 uppercase tracking-wide">
              {day.slice(0, 3)}
            </div>
          ))}
        </div>
        
        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {emptyDays.map((_, index) => (
            <div key={`empty-${index}`} className="aspect-square" />
          ))}
          
          {monthDays.map(date => {
            const isDisabled = isWeekend(date) || isPastDate(date);
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(date).padStart(2, '0')}`;
            const isSelected = selectedDate === dateStr;
            const isToday = date === 10; // March 10, 2026
            
            return (
              <button
                key={date}
                onClick={() => handleDateClick(date)}
                onKeyDown={(e) => handleKeyDown(e, date)}
                disabled={isDisabled}
                aria-label={`${isDisabled ? 'Unavailable' : 'Available'} date: March ${date}, 2026`}
                aria-pressed={isSelected}
                className={cn(
                  'aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2',
                  {
                    'bg-gray-50 text-gray-300 cursor-not-allowed': isDisabled,
                    'bg-indigo-600 text-white shadow-lg scale-105 ring-2 ring-indigo-200': isSelected,
                    'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:scale-105 cursor-pointer hover:shadow-md': !isDisabled && !isSelected,
                    'ring-2 ring-indigo-300': isToday && !isSelected && !isDisabled
                  }
                )}
              >
                {date}
                {isToday && !isSelected && (
                  <span className="absolute w-1 h-1 bg-indigo-600 rounded-full mt-6"></span>
                )}
              </button>
            );
          })}
        </div>
        
        {/* Legend */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex flex-wrap gap-4 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-indigo-600 rounded"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-300 rounded"></div>
              <span>Unavailable</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-indigo-300 rounded"></div>
              <span>Today</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
