// 필요한 라이브러리 및 타입 import
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Task, TeamProject, Course } from '../types/index';

// MonthlyCalendarView 컴포넌트의 Props 인터페이스 정의
// MonthlyCalendarView 컴포넌트의 Props 인터페이스 정의
interface MonthlyCalendarViewProps {
  selectedDate: Date; // 현재 선택된 날짜
  onSelectDate: (date: Date) => void; // 날짜 선택 핸들러
  tasks: Task[]; // 태스크 목록
  teamProjects?: TeamProject[]; // 팀 프로젝트 정보 (팀 이름 표시용)
  courses?: Course[]; // 강의 목록 (강의 색상 표시용)
}

// 월간 캘린더 뷰 컴포넌트
export function MonthlyCalendarView({ selectedDate, onSelectDate, tasks, teamProjects = [], courses = [] }: MonthlyCalendarViewProps) {

  // 태스크의 팀 프로젝트 정보 가져오기
  const getTeamProject = (teamProjectId?: string) => {
    if (!teamProjectId) return null;
    return teamProjects.find(tp => tp.id === teamProjectId);
  };

  // 현재 표시할 월 상태 (기본값: 오늘 날짜의 월)
  const [currentMonth, setCurrentMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  // 현재 월의 일수 계산
  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  // 현재 월의 첫 번째 날의 요일 계산 (0=일요일, 1=월요일, ...)
  const firstDayOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay();

  // 요일 라벨 배열
  const weekDays = ['일', '월', '화', '수', '목', '금', '토'];

  // 특정 날짜의 태스크들을 가져오는 함수
  const getTasksForDate = (date: Date) => {
    return tasks.filter(task =>
      task.dueDate?.toDateString() === date.toDateString()
    );
  };

  // 오늘 날짜인지 확인하는 함수
  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  // 선택된 날짜인지 확인하는 함수
  const isSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  // 이전 달로 이동하는 함수
  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  // 다음 달로 이동하는 함수
  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  // 태스크 색상 반환 함수
  const getTaskColor = (task: Task) => {
    // 1순위: 팀 프로젝트 ID가 있는 경우 해당 팀 색상 반환
    if (task.teamProjectId) {
      const teamProject = getTeamProject(task.teamProjectId);
      if (teamProject && teamProject.color) {
        return teamProject.color;
      }
    }

    // 2순위: 강의 ID가 있는 경우 해당 강의 색상 반환
    if (task.courseId) {
      const course = courses.find(c => c.id === task.courseId);
      if (course && course.color) {
        return course.color;
      }
    }

    // 3순위: 카테고리별 기본 색상
    switch (task.category) {
      case 'assignment': // 과제 - 빨간색 (강의 정보 없을 때)
        return '#FF6B6B';
      case 'quiz': // 퀴즈 - 청록색 (강의 정보 없을 때)
        return '#4ECDC4';
      case 'lecture': // 강의 - 민트색 (강의 정보 없을 때)
        return '#95E1D3';
      case 'personal': // 개인일정 - 보라색 (다른 색상과 구분을 위해 변경)
        return '#9B59B6';
      default:
        return '#1a4d8f'; // 기본 네이비 블루
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* 헤더 영역 - 월 네비게이션 */}
      <div className="flex items-center justify-between px-8 py-4" style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.1)' }}>
        <div className="flex items-center gap-4">
          {/* 이전 달 버튼 */}
          <button
            onClick={goToPreviousMonth}
            className="p-2 rounded-lg transition-colors"
            style={{ color: 'var(--navy-primary)' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          {/* 현재 년월 표시 */}
          <h2 className="text-2xl" style={{ color: 'var(--navy-primary)' }}>
            {currentMonth.getFullYear()}.{String(currentMonth.getMonth() + 1).padStart(2, '0')}
          </h2>
          {/* 다음 달 버튼 */}
          <button
            onClick={goToNextMonth}
            className="p-2 rounded-lg transition-colors"
            style={{ color: 'var(--navy-primary)' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* 캘린더 그리드 */}
      <div className="flex-1 p-6 overflow-hidden">
        <div className="h-full flex flex-col">
          {/* 요일 헤더 */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {weekDays.map((day, index) => (
              <div
                key={day}
                className="text-center py-3"
                style={{
                  // 일요일은 빨간색, 토요일은 청록색, 나머지는 네이비 블루
                  color: index === 0 ? '#FF6B6B' : index === 6 ? '#4ECDC4' : 'var(--navy-primary)',
                }}
              >
                {day}
              </div>
            ))}
          </div>

          {/* 캘린더 날짜 그리드 */}
          <div className="grid grid-cols-7 gap-2 flex-1" style={{ gridAutoRows: '1fr' }}>
            {/* 월의 첫 번째 날 이전의 빈 셀들 */}
            {Array.from({ length: firstDayOfMonth }).map((_, index) => (
              <div
                key={`empty-${index}`}
                className="rounded-lg"
                style={{ backgroundColor: 'var(--blue-lightest)' }}
              />
            ))}

            {/* 월의 날짜들 렌더링 */}
            {Array.from({ length: daysInMonth }).map((_, index) => {
              const day = index + 1;
              const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
              const dayOfWeek = (firstDayOfMonth + index) % 7; // 0=일요일, 6=토요일
              const isWeekend = dayOfWeek === 0 || dayOfWeek === 6; // 주말 여부
              const dayTasks = getTasksForDate(date); // 해당 날짜의 태스크 목록
              const selected = isSelected(date); // 선택된 날짜인지
              const today = isToday(date); // 오늘 날짜인지

              return (
                <button
                  key={day}
                  onClick={() => onSelectDate(date)} // 날짜 클릭 시 선택
                  className="rounded-lg p-2 flex flex-col items-start transition-all overflow-hidden"
                  style={{
                    backgroundColor: selected
                      ? 'rgba(26, 77, 143, 0.1)' // 선택된 날짜는 밝은 네이비 블루 배경
                      : 'white',
                    border: selected
                      ? '2px solid var(--navy-primary)' // 선택된 날짜는 진한 테두리
                      : '1px solid rgba(26, 77, 143, 0.1)',
                  }}
                  onMouseEnter={(e) => {
                    if (!selected) {
                      e.currentTarget.style.backgroundColor = 'var(--blue-lightest)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!selected) {
                      e.currentTarget.style.backgroundColor = 'white';
                    }
                  }}
                >
                  {/* 날짜 번호 */}
                  <div className="w-full flex items-center justify-between mb-1">
                    <span
                      className="text-sm"
                      style={{
                        // 일요일은 빨간색, 토요일은 청록색, 나머지는 네이비 블루
                        color: dayOfWeek === 0 ? '#FF6B6B' : dayOfWeek === 6 ? '#4ECDC4' : 'var(--navy-primary)',
                      }}
                    >
                      {day}
                    </span>
                  </div>

                  {/* 태스크 목록 - 최대 3개까지 표시 */}
                  <div className="w-full space-y-1">
                    {dayTasks.slice(0, 3).map((task) => {
                      const teamProject = getTeamProject(task.teamProjectId);
                      return (
                        <div
                          key={task.id}
                          className="text-xs px-2 py-1 rounded text-left"
                          style={{
                            backgroundColor: getTaskColor(task), // 카테고리별/강의별 색상
                            color: 'white',
                            opacity: task.completed ? 0.6 : 1, // 완료된 태스크는 투명도 적용
                          }}
                        >
                          {/* 팀 프로젝트 이름 표시 (팀 프로젝트에 속한 경우) */}
                          {teamProject && (
                            <div className="text-[10px] opacity-90 mb-0.5 truncate">
                              [{teamProject.name}]
                            </div>
                          )}
                          {/* 태스크 제목 */}
                          <div className="truncate">
                            {task.title}
                          </div>
                        </div>
                      );
                    })}
                    {/* 태스크가 3개 이상인 경우 "더보기" 표시 */}
                    {dayTasks.length > 3 && (
                      <div
                        className="text-xs px-2 py-1 text-center"
                        style={{ color: 'rgba(26, 77, 143, 0.6)' }}
                      >
                        +{dayTasks.length - 3}개 더보기
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
