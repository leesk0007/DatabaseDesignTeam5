import { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, PlayCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Course, CourseItem } from '../types/index';

interface AttendanceViewProps {
  courses: Course[];
  courseItems: CourseItem[];
  onBack: () => void;
  onNavigateToLecture: (courseId: string) => void;
}

export function AttendanceView({ courses, courseItems, onBack, onNavigateToLecture }: AttendanceViewProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);

  // 과목별 출석 통계 계산
  const getAttendanceStats = (courseId: string, totalWeeks: number) => {
    const lectures = courseItems.filter(item => item.courseId === courseId && item.type === 'lecture');

    // 주차별로 강의 그룹화
    const weeklyStatus: Record<number, { total: number; watched: number }> = {};

    lectures.forEach(lecture => {
      if (!weeklyStatus[lecture.week]) {
        weeklyStatus[lecture.week] = { total: 0, watched: 0 };
      }
      weeklyStatus[lecture.week].total += 1;
      if (lecture.watched) {
        weeklyStatus[lecture.week].watched += 1;
      }
    });

    // 출석 인정된 주차 수 계산 (해당 주차의 모든 강의를 들었을 때 출석 인정)
    let attendedWeeks = 0;
    for (let i = 1; i <= totalWeeks; i++) {
      // 해당 주차에 강의가 없는 경우? -> 현재는 출석으로 간주하지 않거나(0/0), 
      // 데이터상 강의가 아예 없으면 예외지만, 보통 강의가 있으면 체크.
      // 여기서는 "강의가 있는 주차" 중에서 "모두 들은 주차"만 카운트하거나,
      // 단순하게 '시청 완료한 강의 수 / 전체 강의 수'로 진도율을 표시할 수도 있음.
      // 사용자 요청: "해당 과목의 온라인 강의 시청여부로 출석률 계산"
      // -> 주차별 출석 여부(Week N: O/X)를 판단해야 하므로, "해당 주의 모든 강의 완강 시 O" 로직 적용
      const status = weeklyStatus[i];
      if (status && status.total > 0 && status.total === status.watched) {
        attendedWeeks++;
      }
    }

    return { attendedWeeks, totalWeeks };
  };

  const getWeeklyAttendanceStatus = (courseId: string, week: number) => {
    const lectures = courseItems.filter(item => item.courseId === courseId && item.type === 'lecture' && item.week === week);
    if (lectures.length === 0) return { status: 'none', total: 0, watched: 0 }; // 강의 없음

    const watchedCount = lectures.filter(l => l.watched).length;
    const isAttended = watchedCount === lectures.length;

    return {
      status: isAttended ? 'attended' : 'absent',
      total: lectures.length,
      watched: watchedCount
    };
  };

  return (
    <div className="flex flex-1 bg-white">
      {/* 왼쪽: 과목 리스트 */}
      <div className="w-80 flex flex-col" style={{ borderRight: '1px solid rgba(26, 77, 143, 0.2)' }}>
        <div className="p-4" style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.2)' }}>
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 transition-colors"
            style={{ color: 'var(--navy-primary)' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            뒤로 가기
          </Button>
          <h2 style={{ color: 'var(--navy-primary)' }}>출석 확인</h2>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {courses.map(course => {
              const stats = getAttendanceStats(course.id, course.totalWeeks);
              const percentage = stats.totalWeeks > 0
                ? Math.round((stats.attendedWeeks / stats.totalWeeks) * 100)
                : 0;

              return (
                <Card
                  key={course.id}
                  className="p-4 cursor-pointer transition-colors"
                  style={{
                    border: selectedCourseId === course.id
                      ? '2px solid var(--navy-primary)'
                      : '2px solid rgba(26, 77, 143, 0.2)',
                    backgroundColor: selectedCourseId === course.id
                      ? 'var(--blue-lightest)'
                      : 'white'
                  }}
                  onClick={() => setSelectedCourseId(course.id)}
                >
                  <h3 className="mb-2" style={{ color: 'var(--navy-primary)' }}>{course.name}</h3>
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                      {stats.attendedWeeks} / {stats.totalWeeks}주 출석
                    </span>
                    <span style={{ color: 'var(--navy-primary)', fontWeight: 'bold' }}>
                      {percentage}%
                    </span>
                  </div>
                  {/* 진행률 바 */}
                  <div className="w-full h-2 bg-gray-100 rounded-full mt-2 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: course.color
                      }}
                    />
                  </div>
                </Card>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* 오른쪽: 주차별 출석 현황 */}
      <div className="flex-1 flex flex-col">
        {selectedCourseId ? (
          <>
            <div className="p-6" style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.2)' }}>
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="mb-2 text-xl" style={{ color: 'var(--navy-primary)' }}>
                    {courses.find(c => c.id === selectedCourseId)?.name}
                  </h2>
                  <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                    온라인 강의 시청 완료 시 자동으로 출석 처리됩니다.
                  </p>
                </div>
                <Button
                  onClick={() => onNavigateToLecture(selectedCourseId)}
                  style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}
                >
                  <PlayCircle className="w-4 h-4 mr-2" />
                  강의 들으러 가기
                </Button>
              </div>
            </div>

            <ScrollArea className="flex-1">
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Array.from(
                    { length: courses.find(c => c.id === selectedCourseId)?.totalWeeks || 16 },
                    (_, i) => i + 1
                  ).map(week => {
                    const { status, total, watched } = getWeeklyAttendanceStatus(selectedCourseId, week);
                    const isAttended = status === 'attended';
                    const isNoClass = status === 'none';

                    return (
                      <Card
                        key={week}
                        className="p-4 transition-all"
                        style={{
                          border: isAttended
                            ? '2px solid var(--navy-primary)'
                            : isNoClass ? '1px dashed rgba(26, 77, 143, 0.2)' : '2px solid rgba(255, 107, 107, 0.3)',
                          backgroundColor: isAttended
                            ? 'var(--blue-lightest)'
                            : isNoClass ? 'rgba(0,0,0,0.02)' : 'white',
                          opacity: isNoClass ? 0.6 : 1
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p style={{ color: 'var(--navy-primary)', fontWeight: 'bold' }}>
                              {week}주차
                            </p>
                            {!isNoClass && (
                              <p className="text-xs mt-1" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                                강의 {watched} / {total} 완료
                              </p>
                            )}
                            {isNoClass && (
                              <p className="text-xs mt-1" style={{ color: 'rgba(26, 77, 143, 0.4)' }}>
                                강의 없음
                              </p>
                            )}
                          </div>
                          {isAttended ? (
                            <CheckCircle2 className="w-6 h-6" style={{ color: 'var(--navy-primary)' }} />
                          ) : isNoClass ? (
                            <span className="text-xs text-gray-400">-</span>
                          ) : (
                            <XCircle className="w-6 h-6" style={{ color: '#FF6B6B' }} />
                          )}
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </ScrollArea>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <p style={{ color: 'rgba(26, 77, 143, 0.4)' }}>
                왼쪽에서 과목을 선택하여 출석 현황을 확인하세요
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
