import { ArrowLeft, BookOpen, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Course } from './CourseDetailView';

interface CourseListViewProps {
  courses: Course[];
  onBack: () => void;
  onSelectCourse: (courseId: string) => void;
  getCourseProgress: (courseId: string) => number;
}

export function CourseListView({ 
  courses, 
  onBack, 
  onSelectCourse,
  getCourseProgress 
}: CourseListViewProps) {
  return (
    <div className="flex-1 flex flex-col overflow-hidden" style={{ backgroundColor: 'var(--blue-lightest)' }}>
      {/* 헤더 */}
      <div className="p-6 border-b" style={{ backgroundColor: 'white', borderColor: 'rgba(26, 77, 143, 0.1)' }}>
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="gap-2"
            style={{ color: 'var(--navy-primary)' }}
          >
            <ArrowLeft className="w-4 h-4" />
            뒤로 가기
          </Button>
        </div>

        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="w-8 h-8" style={{ color: 'var(--navy-primary)' }} />
          <h1 className="text-2xl" style={{ color: 'var(--navy-primary)' }}>
            내 강의
          </h1>
        </div>
        <p style={{ color: 'rgba(26, 77, 143, 0.7)' }}>
          수강 중인 강의 {courses.length}개
        </p>
      </div>

      {/* 강의 목록 */}
      <div className="flex-1 overflow-y-auto p-6">
        {courses.length === 0 ? (
          <div className="text-center py-12" style={{ color: 'rgba(26, 77, 143, 0.5)' }}>
            수강 중인 강의가 없습니다
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((course) => {
              const progress = getCourseProgress(course.id);
              
              return (
                <button
                  key={course.id}
                  onClick={() => onSelectCourse(course.id)}
                  className="p-6 rounded-xl border transition-all hover:shadow-lg text-left"
                  style={{
                    backgroundColor: 'white',
                    borderColor: 'rgba(26, 77, 143, 0.1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = 'var(--navy-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'rgba(26, 77, 143, 0.1)';
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: 'var(--blue-light)' }}
                    >
                      <BookOpen className="w-6 h-6" style={{ color: 'var(--navy-primary)' }} />
                    </div>
                    <div
                      className="px-3 py-1 rounded-full text-xs flex items-center gap-1"
                      style={{
                        backgroundColor: progress >= 80 ? 'rgba(76, 175, 80, 0.1)' : 'var(--blue-lightest)',
                        color: progress >= 80 ? '#4caf50' : 'var(--navy-primary)',
                      }}
                    >
                      <TrendingUp className="w-3 h-3" />
                      {progress}%
                    </div>
                  </div>

                  <h3 className="mb-2" style={{ color: 'var(--navy-primary)' }}>
                    {course.name}
                  </h3>
                  <p className="text-sm mb-4" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                    {course.professor}
                  </p>

                  {/* 진행률 바 */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span style={{ color: 'rgba(26, 77, 143, 0.6)' }}>출석률</span>
                      <span style={{ color: 'var(--navy-primary)' }}>{progress}%</span>
                    </div>
                    <div
                      className="h-2 rounded-full"
                      style={{ backgroundColor: 'rgba(26, 77, 143, 0.1)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          backgroundColor: progress >= 80 ? '#4caf50' : 'var(--navy-primary)',
                          width: `${progress}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t flex items-center justify-between" style={{ borderColor: 'rgba(26, 77, 143, 0.1)' }}>
                    <span className="text-xs" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                      총 {course.totalWeeks}주차
                    </span>
                    <span 
                      className="text-xs"
                      style={{ color: 'var(--navy-primary)' }}
                    >
                      자세히 보기 →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
