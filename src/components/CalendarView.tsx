import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Task } from '../App';

interface CalendarViewProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  tasks: Task[];
}

export function CalendarView({ selectedDate, onSelectDate, tasks }: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2024, 9, 1)); // October 2024

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay();

  const weekDays = ['일', '월', '화', '수', '목', '금', '토'];

  const hasTaskOnDate = (date: Date) => {
    return tasks.some(task => 
      task.dueDate?.toDateString() === date.toDateString()
    );
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  return (
    <div className="flex-shrink-0 p-3" style={{ backgroundColor: 'var(--blue-light)' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={goToPreviousMonth}
          className="p-1 rounded transition-colors"
          style={{ color: 'var(--navy-primary)' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(168, 200, 225, 0.7)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <h2 className="text-sm" style={{ color: 'var(--navy-primary)' }}>
          {currentMonth.getFullYear()}년 {currentMonth.getMonth() + 1}월
        </h2>
        <button
          onClick={goToNextMonth}
          className="p-1 rounded transition-colors"
          style={{ color: 'var(--navy-primary)' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(168, 200, 225, 0.7)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="rounded-lg p-2" style={{ backgroundColor: 'var(--blue-lighter)' }}>
        {/* Week days header */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {weekDays.map((day, index) => (
            <div
              key={day}
              className="text-center py-1 text-xs"
              style={{ color: 'var(--navy-primary)' }}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for days before month starts */}
          {Array.from({ length: firstDayOfMonth }).map((_, index) => (
            <div key={`empty-${index}`} className="aspect-square" />
          ))}

          {/* Days of the month */}
          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;
            const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
            const dayOfWeek = (firstDayOfMonth + index) % 7;
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const hasTasks = hasTaskOnDate(date);
            const selected = isSelected(date);
            const today = isToday(date);

            return (
              <button
                key={day}
                onClick={() => onSelectDate(date)}
                className={`aspect-square flex items-center justify-center rounded-md transition-all text-xs ${hasTasks ? 'relative' : ''}`}
                style={{
                  backgroundColor: selected 
                    ? 'white' 
                    : today 
                    ? 'var(--navy-primary)' 
                    : 'transparent',
                  color: selected
                    ? 'var(--navy-primary)'
                    : today
                    ? 'white'
                    : 'var(--navy-primary)',
                  ...(selected && { boxShadow: '0 0 0 2px rgba(255, 255, 255, 0.5)' })
                }}
                onMouseEnter={(e) => {
                  if (!selected && !today) {
                    e.currentTarget.style.backgroundColor = 'rgba(168, 200, 225, 0.7)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!selected && !today) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <span>
                  {day}
                </span>
                {hasTasks && !selected && (
                  <div className="absolute bottom-0.5 w-0.5 h-0.5 rounded-full" style={{ backgroundColor: 'var(--navy-primary)' }} />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
