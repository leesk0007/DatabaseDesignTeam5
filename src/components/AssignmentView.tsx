// 필요한 라이브러리 및 타입 import
import { useState } from 'react';
import { ClipboardList, CheckCircle2, Clock, Calendar } from 'lucide-react';
import { CourseItem } from '../types/index';
import { ScrollArea } from './ui/scroll-area';
import { Checkbox } from './ui/checkbox';

// AssignmentView 컴포넌트의 Props 인터페이스 정의
interface AssignmentViewProps {
  courseItems: CourseItem[]; // 강의 자료 목록 (과제 필터링용)
  courses: Array<{ id: string; name: string; color: string }>; // 강의 목록 (강의 이름 및 색상 표시용)
  onToggleComplete: (itemId: string) => void; // 과제 완료 상태 토글 함수
  onSelectItem: (itemId: string) => void; // 과제 선택 핸들러 (상세 보기)
}

// 과제 뷰 컴포넌트 - 과제 목록을 표시하고 관리
export function AssignmentView({ courseItems, courses, onToggleComplete, onSelectItem }: AssignmentViewProps) {
  // 필터 상태 관리
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [selectedCourse, setSelectedCourse] = useState<string | 'all'>('all');

  // 강의 자료 중 과제만 필터링
  const assignments = courseItems.filter(item => item.type === 'assignment');

  // 필터에 따른 과제 필터링
  const filteredAssignments = assignments.filter(item => {
    // 코스 필터링
    if (selectedCourse !== 'all' && item.courseId !== selectedCourse) return false;

    // 상태 필터링
    if (filter === 'pending') return !item.completed; // 미제출 과제
    if (filter === 'completed') return item.completed; // 제출완료 과제
    return true; // 전체
  });

  // 강의별로 그룹화 (필터 버튼용)
  const groupedByCourse = courses.map(course => ({
    course,
    assignments: assignments.filter(a => a.courseId === course.id)
  })).filter(group => group.assignments.length > 0);

  // 통계 계산
  const pendingCount = assignments.filter(a => !a.completed).length; // 미제출 과제 수
  const completedCount = assignments.filter(a => a.completed).length; // 제출완료 과제 수

  // 강의 ID로 강의 정보 가져오기
  const getCourse = (courseId: string) => courses.find(c => c.id === courseId);

  // 마감일 기준으로 정렬 (마감일이 없는 것은 뒤로)
  const sortedAssignments = [...filteredAssignments].sort((a, b) => {
    if (!a.dueDate) return 1; // 마감일이 없으면 뒤로
    if (!b.dueDate) return -1; // 마감일이 없으면 뒤로
    return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(); // 마감일 오름차순
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* 헤더 영역 */}
      <div className="px-8 py-6" style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.1)' }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {/* 아이콘 */}
            <div className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#FF6B6B' }}
            >
              <ClipboardList className="w-7 h-7 text-white" />
            </div>
            <div>
              {/* 제목 및 통계 */}
              <h1 className="text-2xl" style={{ color: 'var(--navy-primary)' }}>
                과제
              </h1>
              <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                총 {assignments.length}개 · 미제출 {pendingCount}개 · 제출완료 {completedCount}개
              </p>
            </div>
          </div>
        </div>

        {/* 필터 탭 */}
        <div className="flex gap-2">
          {/* 전체 버튼 */}
          <button
            onClick={() => setFilter('all')}
            className="px-4 py-2 rounded-lg transition-all text-sm"
            style={{
              backgroundColor: filter === 'all' ? 'var(--navy-primary)' : 'transparent',
              color: filter === 'all' ? 'white' : 'var(--navy-primary)',
              border: filter === 'all' ? 'none' : '1px solid rgba(26, 77, 143, 0.2)',
            }}
          >
            전체 ({assignments.length})
          </button>
          {/* 미제출 버튼 */}
          <button
            onClick={() => setFilter('pending')}
            className="px-4 py-2 rounded-lg transition-all text-sm"
            style={{
              backgroundColor: filter === 'pending' ? '#FF6B6B' : 'transparent',
              color: filter === 'pending' ? 'white' : '#FF6B6B',
              border: filter === 'pending' ? 'none' : '1px solid #FF6B6B',
            }}
          >
            미제출 ({pendingCount})
          </button>
          {/* 제출완료 버튼 */}
          <button
            onClick={() => setFilter('completed')}
            className="px-4 py-2 rounded-lg transition-all text-sm"
            style={{
              backgroundColor: filter === 'completed' ? '#4ECDC4' : 'transparent',
              color: filter === 'completed' ? 'white' : '#4ECDC4',
              border: filter === 'completed' ? 'none' : '1px solid #4ECDC4',
            }}
          >
            제출완료 ({completedCount})
          </button>
        </div>

        {/* 강의별 필터 탭 (새로 추가) */}
        <div className="flex gap-2 flex-wrap mt-4">
          <button
            onClick={() => setSelectedCourse('all')}
            className="px-4 py-2 rounded-lg transition-all text-sm"
            style={{
              backgroundColor: selectedCourse === 'all' ? 'var(--navy-primary)' : 'transparent',
              color: selectedCourse === 'all' ? 'white' : 'var(--navy-primary)',
              border: selectedCourse === 'all' ? 'none' : '1px solid rgba(26, 77, 143, 0.2)',
            }}
          >
            전체 과목
          </button>

          {groupedByCourse.map(({ course, assignments: courseAssignments }) => (
            <button
              key={course.id}
              onClick={() => setSelectedCourse(course.id)}
              className="px-4 py-2 rounded-lg transition-all text-sm"
              style={{
                backgroundColor: selectedCourse === course.id ? course.color : 'transparent',
                color: selectedCourse === course.id ? 'white' : course.color,
                border: selectedCourse === course.id ? 'none' : `1px solid ${course.color}`,
              }}
            >
              {course.name} ({courseAssignments.length})
            </button>
          ))}
        </div>
      </div>

      {/* 과제 목록 */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <ScrollArea className="h-full p-8">
          {sortedAssignments.length === 0 ? (
            // 과제가 없을 때 표시
            <div className="text-center py-12">
              <ClipboardList className="w-16 h-16 mx-auto mb-4" style={{ color: 'rgba(26, 77, 143, 0.3)' }} />
              <p style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                {filter === 'pending' ? '미제출 과제가 없습니다' :
                  filter === 'completed' ? '제출완료한 과제가 없습니다' :
                    '과제가 없습니다'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedAssignments.map((assignment) => {
                const course = getCourse(assignment.courseId);
                // 마감 초과 여부 확인 (마감일이 지났고 완료하지 않은 경우)
                const isOverdue = assignment.dueDate && new Date(assignment.dueDate) < new Date() && !assignment.completed;

                return (
                  <div
                    key={assignment.id}
                    className="p-4 rounded-lg transition-all"
                    style={{
                      backgroundColor: 'white',
                      border: `2px solid ${isOverdue ? '#FF6B6B' : 'rgba(26, 77, 143, 0.1)'}`, // 마감 초과는 빨간 테두리
                      opacity: assignment.completed ? 0.7 : 1, // 완료된 과제는 투명도 적용
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--blue-lightest)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'white';
                    }}
                  >
                    <div className="flex items-start gap-4">
                      {/* 완료 체크박스 */}
                      <Checkbox
                        checked={assignment.completed}
                        onCheckedChange={() => onToggleComplete(assignment.id)}
                        className="mt-1"
                      />

                      {/* 강의 색상 아이콘 */}
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: (course?.color || '#FF6B6B') + '20' }} // 색상에 투명도 추가
                      >
                        <ClipboardList className="w-5 h-5" style={{ color: course?.color || '#FF6B6B' }} />
                      </div>

                      {/* 과제 정보 */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          {/* 과제 제목 (클릭 시 상세 보기) */}
                          <button
                            onClick={() => onSelectItem(assignment.id)}
                            className="text-left hover:underline"
                          >
                            <p
                              className={assignment.completed ? 'line-through' : ''} // 완료된 과제는 취소선
                              style={{ color: 'var(--navy-primary)' }}
                            >
                              {assignment.title}
                            </p>
                          </button>
                          {/* 완료 배지 */}
                          {assignment.completed && (
                            <div className="flex items-center gap-1 text-xs px-2 py-1 rounded flex-shrink-0"
                              style={{ backgroundColor: '#4ECDC4', color: 'white' }}
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              제출완료
                            </div>
                          )}
                          {/* 마감 초과 배지 */}
                          {isOverdue && (
                            <div className="flex items-center gap-1 text-xs px-2 py-1 rounded flex-shrink-0"
                              style={{ backgroundColor: '#FF6B6B', color: 'white' }}
                            >
                              <Clock className="w-3 h-3" />
                              마감초과
                            </div>
                          )}
                        </div>

                        {/* 상세 정보 (강의명, 주차, 마감일) */}
                        <div className="flex items-center gap-4 text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                          <span>{course?.name}</span>
                          <span>·</span>
                          <span>{assignment.week}주차</span>
                          {assignment.dueDate && (
                            <>
                              <span>·</span>
                              <div className="flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {/* Date 객체를 한글 날짜 형식으로 변환 */}
                                <span>마감: {assignment.dueDate instanceof Date ? assignment.dueDate.toLocaleDateString('ko-KR') : assignment.dueDate}</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  );
}
