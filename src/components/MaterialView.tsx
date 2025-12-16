import { useState } from 'react';
import { FileText, Download, ExternalLink } from 'lucide-react';
import { CourseItem } from '../types/index';
import { ScrollArea } from './ui/scroll-area';

interface MaterialViewProps {
  courseItems: CourseItem[];
  courses: Array<{ id: string; name: string; color: string }>;
  onSelectItem: (itemId: string) => void;
}

export function MaterialView({ courseItems, courses, onSelectItem }: MaterialViewProps) {
  const [selectedCourse, setSelectedCourse] = useState<string | 'all'>('all');

  const materials = courseItems.filter(item => item.type === 'material');

  const filteredMaterials = selectedCourse === 'all'
    ? materials
    : materials.filter(item => item.courseId === selectedCourse);

  const getCourse = (courseId: string) => courses.find(c => c.id === courseId);

  // 강의별로 그룹화
  const groupedByCourse = courses.map(course => ({
    course,
    materials: materials.filter(m => m.courseId === course.id)
  })).filter(group => group.materials.length > 0);

  // 주차별로 정렬
  const sortedMaterials = [...filteredMaterials].sort((a, b) => {
    if (a.courseId !== b.courseId) {
      return a.courseId.localeCompare(b.courseId);
    }
    return a.week - b.week;
  });

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* 헤더 */}
      <div className="px-8 py-6" style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.1)' }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: '#FFB84D' }}
            >
              <FileText className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl" style={{ color: 'var(--navy-primary)' }}>
                강의자료
              </h1>
              <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                총 {materials.length}개의 강의자료
              </p>
            </div>
          </div>
        </div>

        {/* 강의 필터 */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedCourse('all')}
            className="px-4 py-2 rounded-lg transition-all text-sm"
            style={{
              backgroundColor: selectedCourse === 'all' ? 'var(--navy-primary)' : 'transparent',
              color: selectedCourse === 'all' ? 'white' : 'var(--navy-primary)',
              border: selectedCourse === 'all' ? 'none' : '1px solid rgba(26, 77, 143, 0.2)',
            }}
          >
            전체 ({materials.length})
          </button>
          {groupedByCourse.map(({ course, materials: courseMaterials }) => (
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
              {course.name} ({courseMaterials.length})
            </button>
          ))}
        </div>
      </div>

      {/* 강의자료 목록 */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <ScrollArea className="h-full p-8">
          {sortedMaterials.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 mx-auto mb-4" style={{ color: 'rgba(26, 77, 143, 0.3)' }} />
              <p style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                강의자료가 없습니다
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedMaterials.map((material) => {
                const course = getCourse(material.courseId);

                return (
                  <div
                    key={material.id}
                    className="p-4 rounded-lg transition-all group"
                    style={{
                      backgroundColor: 'white',
                      border: '1px solid rgba(26, 77, 143, 0.1)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--blue-lightest)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'white';
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: (course?.color || '#FFB84D') + '20' }}
                      >
                        <FileText className="w-5 h-5" style={{ color: course?.color || '#FFB84D' }} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <button
                            onClick={() => onSelectItem(material.id)}
                            className="text-left hover:underline flex-1"
                          >
                            <p style={{ color: 'var(--navy-primary)' }}>
                              {material.title}
                            </p>
                          </button>
                          <button
                            className="opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-lg flex-shrink-0"
                            style={{
                              backgroundColor: 'var(--blue-light)',
                              color: 'var(--navy-primary)'
                            }}
                            onClick={() => {
                              // 다운로드 기능 (여기서는 알림만)
                              alert('강의자료 다운로드');
                            }}
                          >
                            <Download className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center gap-4 text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                          <span>{course?.name}</span>
                          <span>·</span>
                          <span>{material.week}주차</span>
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
