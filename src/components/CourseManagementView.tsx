import { useState } from 'react';
import { BookOpen, Video, FileText, ClipboardList, CheckCircle2 } from 'lucide-react';
import { Course } from './CourseDetailView';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';

interface CourseManagementViewProps {
  courses: Course[];
  onSelectCourse: (courseId: string) => void;
}

export function CourseManagementView({ courses, onSelectCourse }: CourseManagementViewProps) {
  const [activeTab, setActiveTab] = useState<'courses' | 'lectures' | 'materials' | 'assignments' | 'quizzes'>('courses');

  const tabs = [
    { id: 'courses' as const, label: '강의 목록', icon: BookOpen },
    { id: 'lectures' as const, label: '온라인 강의', icon: Video },
    { id: 'materials' as const, label: '강의자료', icon: FileText },
    { id: 'assignments' as const, label: '과제', icon: ClipboardList },
    { id: 'quizzes' as const, label: '퀴즈', icon: CheckCircle2 },
  ];

  // 모든 강의의 아이템을 주차별로 수집
  const allLectures = courses.flatMap(course => 
    course.weeks.flatMap(week => 
      week.items
        .filter(item => item.type === 'lecture')
        .map(item => ({ ...item, courseName: course.name, courseColor: course.color, week: week.week }))
    )
  );

  const allMaterials = courses.flatMap(course => 
    course.weeks.flatMap(week => 
      week.items
        .filter(item => item.type === 'material')
        .map(item => ({ ...item, courseName: course.name, courseColor: course.color, week: week.week }))
    )
  );

  const allAssignments = courses.flatMap(course => 
    course.weeks.flatMap(week => 
      week.items
        .filter(item => item.type === 'assignment')
        .map(item => ({ ...item, courseName: course.name, courseColor: course.color, week: week.week }))
    )
  );

  const allQuizzes = courses.flatMap(course => 
    course.weeks.flatMap(week => 
      week.items
        .filter(item => item.type === 'quiz')
        .map(item => ({ ...item, courseName: course.name, courseColor: course.color, week: week.week }))
    )
  );

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* 헤더 */}
      <div className="px-8 py-6" style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.1)' }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: 'var(--navy-primary)' }}
          >
            <BookOpen className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl" style={{ color: 'var(--navy-primary)' }}>
            강의 관리
          </h1>
        </div>

        {/* 탭 네비게이션 */}
        <div className="flex gap-2">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all"
                style={{
                  backgroundColor: isActive ? 'var(--navy-primary)' : 'transparent',
                  color: isActive ? 'white' : 'var(--navy-primary)',
                  border: isActive ? 'none' : '1px solid rgba(26, 77, 143, 0.2)',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'var(--blue-lightest)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 컨텐츠 영역 */}
      <ScrollArea className="flex-1 p-8">
        {activeTab === 'courses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map(course => {
              const totalItems = course.weeks.reduce((sum, week) => sum + week.items.length, 0);
              const completedItems = course.weeks.reduce(
                (sum, week) => sum + week.items.filter(item => item.completed).length,
                0
              );
              const progress = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

              return (
                <button
                  key={course.id}
                  onClick={() => onSelectCourse(course.id)}
                  className="p-6 rounded-lg text-left transition-all"
                  style={{
                    backgroundColor: 'white',
                    border: '1px solid rgba(26, 77, 143, 0.1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--blue-lightest)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(26, 77, 143, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div className="flex items-start gap-3 mb-4">
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: course.color + '20' }}
                    >
                      <BookOpen className="w-6 h-6" style={{ color: course.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="truncate mb-1" style={{ color: 'var(--navy-primary)' }}>
                        {course.name}
                      </h3>
                      <p className="text-xs" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                        {course.professor}
                      </p>
                    </div>
                  </div>

                  {/* 진행률 */}
                  <div className="mb-3">
                    <div className="flex justify-between text-xs mb-1" style={{ color: 'rgba(26, 77, 143, 0.8)' }}>
                      <span>진행률</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full" style={{ backgroundColor: 'var(--blue-lighter)' }}>
                      <div 
                        className="h-full rounded-full transition-all"
                        style={{ 
                          backgroundColor: course.color,
                          width: `${progress}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* 통계 */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 rounded" style={{ backgroundColor: 'var(--blue-lightest)' }}>
                      <p className="text-xs" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>강의</p>
                      <p className="text-sm" style={{ color: 'var(--navy-primary)' }}>
                        {course.weeks.reduce((sum, w) => sum + w.items.filter(i => i.type === 'lecture').length, 0)}
                      </p>
                    </div>
                    <div className="p-2 rounded" style={{ backgroundColor: 'var(--blue-lightest)' }}>
                      <p className="text-xs" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>과제</p>
                      <p className="text-sm" style={{ color: 'var(--navy-primary)' }}>
                        {course.weeks.reduce((sum, w) => sum + w.items.filter(i => i.type === 'assignment').length, 0)}
                      </p>
                    </div>
                    <div className="p-2 rounded" style={{ backgroundColor: 'var(--blue-lightest)' }}>
                      <p className="text-xs" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>퀴즈</p>
                      <p className="text-sm" style={{ color: 'var(--navy-primary)' }}>
                        {course.weeks.reduce((sum, w) => sum + w.items.filter(i => i.type === 'quiz').length, 0)}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {activeTab === 'lectures' && (
          <div className="space-y-3">
            {allLectures.length === 0 ? (
              <div className="text-center py-12">
                <Video className="w-16 h-16 mx-auto mb-4" style={{ color: 'rgba(26, 77, 143, 0.3)' }} />
                <p style={{ color: 'rgba(26, 77, 143, 0.6)' }}>온라인 강의가 없습니다</p>
              </div>
            ) : (
              allLectures.map((lecture, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg flex items-center gap-4"
                  style={{
                    backgroundColor: 'white',
                    border: '1px solid rgba(26, 77, 143, 0.1)',
                  }}
                >
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: lecture.courseColor + '20' }}
                  >
                    <Video className="w-5 h-5" style={{ color: lecture.courseColor }} />
                  </div>
                  <div className="flex-1">
                    <p className="mb-1" style={{ color: 'var(--navy-primary)' }}>{lecture.title}</p>
                    <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                      {lecture.courseName} · {lecture.week}주차
                    </p>
                  </div>
                  {lecture.completed && (
                    <div className="flex items-center gap-1 text-sm px-3 py-1 rounded"
                      style={{ backgroundColor: 'var(--blue-light)', color: 'var(--navy-primary)' }}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>시청완료</span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="space-y-3">
            {allMaterials.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 mx-auto mb-4" style={{ color: 'rgba(26, 77, 143, 0.3)' }} />
                <p style={{ color: 'rgba(26, 77, 143, 0.6)' }}>강의자료가 없습니다</p>
              </div>
            ) : (
              allMaterials.map((material, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg flex items-center gap-4"
                  style={{
                    backgroundColor: 'white',
                    border: '1px solid rgba(26, 77, 143, 0.1)',
                  }}
                >
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: material.courseColor + '20' }}
                  >
                    <FileText className="w-5 h-5" style={{ color: material.courseColor }} />
                  </div>
                  <div className="flex-1">
                    <p className="mb-1" style={{ color: 'var(--navy-primary)' }}>{material.title}</p>
                    <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                      {material.courseName} · {material.week}주차
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'assignments' && (
          <div className="space-y-3">
            {allAssignments.length === 0 ? (
              <div className="text-center py-12">
                <ClipboardList className="w-16 h-16 mx-auto mb-4" style={{ color: 'rgba(26, 77, 143, 0.3)' }} />
                <p style={{ color: 'rgba(26, 77, 143, 0.6)' }}>과제가 없습니다</p>
              </div>
            ) : (
              allAssignments.map((assignment, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg flex items-center gap-4"
                  style={{
                    backgroundColor: 'white',
                    border: '1px solid rgba(26, 77, 143, 0.1)',
                  }}
                >
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: assignment.courseColor + '20' }}
                  >
                    <ClipboardList className="w-5 h-5" style={{ color: assignment.courseColor }} />
                  </div>
                  <div className="flex-1">
                    <p className="mb-1" style={{ color: 'var(--navy-primary)' }}>{assignment.title}</p>
                    <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                      {assignment.courseName} · {assignment.week}주차
                      {assignment.dueDate && ` · 마감: ${assignment.dueDate}`}
                    </p>
                  </div>
                  {assignment.completed && (
                    <div className="flex items-center gap-1 text-sm px-3 py-1 rounded"
                      style={{ backgroundColor: 'var(--blue-light)', color: 'var(--navy-primary)' }}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>제출완료</span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'quizzes' && (
          <div className="space-y-3">
            {allQuizzes.length === 0 ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4" style={{ color: 'rgba(26, 77, 143, 0.3)' }} />
                <p style={{ color: 'rgba(26, 77, 143, 0.6)' }}>퀴즈가 없습니다</p>
              </div>
            ) : (
              allQuizzes.map((quiz, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg flex items-center gap-4"
                  style={{
                    backgroundColor: 'white',
                    border: '1px solid rgba(26, 77, 143, 0.1)',
                  }}
                >
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: quiz.courseColor + '20' }}
                  >
                    <CheckCircle2 className="w-5 h-5" style={{ color: quiz.courseColor }} />
                  </div>
                  <div className="flex-1">
                    <p className="mb-1" style={{ color: 'var(--navy-primary)' }}>{quiz.title}</p>
                    <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                      {quiz.courseName} · {quiz.week}주차
                      {quiz.dueDate && ` · 마감: ${quiz.dueDate}`}
                    </p>
                  </div>
                  {quiz.completed && (
                    <div className="flex items-center gap-1 text-sm px-3 py-1 rounded"
                      style={{ backgroundColor: 'var(--blue-light)', color: 'var(--navy-primary)' }}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>응시완료</span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </ScrollArea>
    </div>
  );
}
