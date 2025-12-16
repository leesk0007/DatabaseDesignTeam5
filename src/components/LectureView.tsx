// 필요한 라이브러리 및 타입 import
import { useState } from 'react';
import { Video, CheckCircle2, Play } from 'lucide-react';
import { CourseItem } from '../types/index';
import { ScrollArea } from './ui/scroll-area';
import { Checkbox } from './ui/checkbox';

// LectureView 컴포넌트의 Props 인터페이스 정의
interface LectureViewProps {
  courseItems: CourseItem[]; // 강의 자료 목록 (강의 필터링용)
  courses: Array<{ id: string; name: string; color: string }>; // 강의 목록 (강의 이름 및 색상 표시용)
  onToggleComplete: (itemId: string) => void; // 강의 시청 완료 상태 토글 함수
  onSelectItem: (itemId: string) => void; // 강의 선택 핸들러 (상세 보기)
}

// 온라인 강의 뷰 컴포넌트 - 강의 목록을 표시하고 관리
export function LectureView({ courseItems, courses, onToggleComplete, onSelectItem }: LectureViewProps) {
  // 필터 상태 관리
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [selectedCourse, setSelectedCourse] = useState<string | 'all'>('all');

  // 강의 자료 중 강의만 필터링
  const lectures = courseItems.filter(item => item.type === 'lecture');

  // 필터에 따른 강의 필터링
  const filteredLectures = lectures.filter(item => {
    // 코스 필터링
    if (selectedCourse !== 'all' && item.courseId !== selectedCourse) return false;

    // 상태 필터링
    if (filter === 'pending') return !item.completed; // 미시청 강의
    if (filter === 'completed') return item.completed; // 시청완료 강의
    return true; // 전체
  });

  // 강의별로 그룹화 (필터 버튼용)
  const groupedByCourse = courses.map(course => ({
    course,
    lectures: lectures.filter(l => l.courseId === course.id)
  })).filter(group => group.lectures.length > 0);

  // 통계 계산
  const pendingCount = lectures.filter(l => !l.completed).length; // 미시청 강의 수
  const completedCount = lectures.filter(l => l.completed).length; // 시청완료 강의 수

  // 강의 ID로 강의 정보 가져오기
  const getCourse = (courseId: string) => courses.find(c => c.id === courseId);

  // 강의 정렬: 먼저 강의 ID로 정렬, 그 다음 주차로 정렬
  const sortedLectures = [...filteredLectures].sort((a, b) => {
    if (a.courseId !== b.courseId) {
      return a.courseId.localeCompare(b.courseId); // 강의 ID 오름차순
    }
    return a.week - b.week; // 주차 오름차순
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* 헤더 영역 */}
      <div className="flex-shrink-0 px-8 py-6" style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.1)' }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            {/* 아이콘 */}
            <div className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#95E1D3' }}
            >
              <Video className="w-7 h-7 text-white" />
            </div>
            <div>
              {/* 제목 및 통계 */}
              <h1 className="text-2xl" style={{ color: 'var(--navy-primary)' }}>
                온라인 강의
              </h1>
              <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                총 {lectures.length}개 · 미시청 {pendingCount}개 · 시청완료 {completedCount}개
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
            전체 ({lectures.length})
          </button>
          {/* 미시청 버튼 */}
          <button
            onClick={() => setFilter('pending')}
            className="px-4 py-2 rounded-lg transition-all text-sm"
            style={{
              backgroundColor: filter === 'pending' ? '#FF6B6B' : 'transparent',
              color: filter === 'pending' ? 'white' : '#FF6B6B',
              border: filter === 'pending' ? 'none' : '1px solid #FF6B6B',
            }}
          >
            미시청 ({pendingCount})
          </button>
          {/* 시청완료 버튼 */}
          <button
            onClick={() => setFilter('completed')}
            className="px-4 py-2 rounded-lg transition-all text-sm"
            style={{
              backgroundColor: filter === 'completed' ? '#95E1D3' : 'transparent',
              color: filter === 'completed' ? 'white' : '#95E1D3',
              border: filter === 'completed' ? 'none' : '1px solid #95E1D3',
            }}
          >
            시청완료 ({completedCount})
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

          {groupedByCourse.map(({ course, lectures: courseLectures }) => (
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
              {course.name} ({courseLectures.length})
            </button>
          ))}
        </div>
      </div>

      {/* 강의 목록 */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <ScrollArea className="h-full p-8">
          {sortedLectures.length === 0 ? (
            // 강의가 없을 때 표시
            <div className="text-center py-12">
              <Video className="w-16 h-16 mx-auto mb-4" style={{ color: 'rgba(26, 77, 143, 0.3)' }} />
              <p style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                {filter === 'pending' ? '미시청 강의가 없습니다' :
                  filter === 'completed' ? '시청완료한 강의가 없습니다' :
                    '온라인 강의가 없습니다'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedLectures.map((lecture) => {
                const course = getCourse(lecture.courseId);

                return (
                  <div
                    key={lecture.id}
                    className="p-4 rounded-lg transition-all"
                    style={{
                      backgroundColor: 'white',
                      border: '1px solid rgba(26, 77, 143, 0.1)',
                      opacity: lecture.completed ? 0.7 : 1, // 완료된 강의는 투명도 적용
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
                        checked={lecture.completed}
                        onCheckedChange={() => onToggleComplete(lecture.id)}
                        className="mt-1"
                      />

                      {/* 강의 아이콘 - 완료 여부에 따라 아이콘 변경 */}
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: (course?.color || '#95E1D3') + '20' }} // 색상에 투명도 추가
                      >
                        {lecture.completed ? (
                          // 완료된 강의는 체크 아이콘
                          <CheckCircle2 className="w-5 h-5" style={{ color: course?.color || '#95E1D3' }} />
                        ) : (
                          // 미완료 강의는 재생 아이콘
                          <Play className="w-5 h-5" style={{ color: course?.color || '#95E1D3' }} />
                        )}
                      </div>

                      {/* 강의 정보 */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          {/* 강의 제목 (클릭 시 상세 보기) */}
                          <button
                            onClick={() => onSelectItem(lecture.id)}
                            className="text-left hover:underline"
                          >
                            <p
                              className={lecture.completed ? 'line-through' : ''} // 완료된 강의는 취소선
                              style={{ color: 'var(--navy-primary)' }}
                            >
                              {lecture.title}
                            </p>
                          </button>
                          {/* 시청완료 배지 */}
                          {lecture.completed && (
                            <div className="flex items-center gap-1 text-xs px-2 py-1 rounded flex-shrink-0"
                              style={{ backgroundColor: '#95E1D3', color: 'white' }}
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              시청완료
                            </div>
                          )}
                        </div>

                        {/* 상세 정보 (강의명, 주차) */}
                        <div className="flex items-center gap-4 text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                          <span>{course?.name}</span>
                          <span>·</span>
                          <span>{lecture.week}주차</span>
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
