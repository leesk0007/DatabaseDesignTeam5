// 필요한 라이브러리 및 타입 import
import React, { useState } from 'react';
import { Checkbox } from './ui/checkbox';
import { Task, TeamProject } from '../App';
import { Button } from './ui/button';
import { StickyNote, Users } from 'lucide-react';
import { TaskNoteDialog } from './TaskNoteDialog';

// DayDetail 컴포넌트의 Props 인터페이스 정의
interface DayDetailProps {
  selectedDate: Date; // 선택된 날짜
  tasks: Task[]; // 해당 날짜의 태스크 목록
  toggleTask: (taskId: string) => void; // 태스크 완료 상태 토글 함수
  updateTaskNote: (taskId: string, note: string) => void; // 태스크 노트 업데이트 함수
  teamProjects?: TeamProject[]; // 팀 프로젝트 목록 (팀 이름 표시용)
}

// 날짜 상세 컴포넌트 - 선택된 날짜의 태스크 목록을 표시
export function DayDetail({ selectedDate, tasks, toggleTask, updateTaskNote, teamProjects = [] }: DayDetailProps) {
  // 노트 편집을 위해 선택된 태스크 상태
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  
  // 날짜를 한글 형식으로 포맷팅하는 함수
  const formatDate = (date: Date) => {
    const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const dayOfWeek = days[date.getDay()];
    return `${month}월 ${day}일 ${dayOfWeek}`;
  };

  return (
    <div>
      {tasks.length === 0 ? (
        // 태스크가 없을 때 표시
        <p className="text-sm text-center py-8" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>일정이 없습니다</p>
      ) : (
        <div className="space-y-3">
          {tasks.map(task => {
            // 태스크에 연결된 팀 프로젝트 찾기
            const teamProject = task.teamProjectId 
              ? teamProjects.find(tp => tp.id === task.teamProjectId)
              : null;
            
            return (
              <div key={task.id} className="flex items-start gap-2">
                {/* 완료 체크박스 */}
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task.id)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* 태스크 제목 */}
                    <span 
                      className={`break-words leading-normal ${task.completed ? 'line-through' : ''}`} // 완료된 태스크는 취소선
                      style={{ color: task.completed ? 'rgba(26, 77, 143, 0.4)' : 'var(--navy-primary)' }}
                    >
                      {task.title}
                    </span>
                    {/* 팀 프로젝트 배지 (팀 프로젝트에 속한 경우) */}
                    {teamProject && (
                      <span 
                        className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded whitespace-nowrap"
                        style={{ 
                          backgroundColor: 'var(--blue-light)',
                          color: 'var(--navy-primary)'
                        }}
                      >
                        <Users size={12} />
                        {teamProject.name}
                      </span>
                    )}
                  </div>
                </div>
                {/* 노트 버튼 - 클릭 시 노트 편집 다이얼로그 열림 */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedTask(task)}
                  className="p-1 h-auto flex-shrink-0 mt-0.5 transition-colors"
                  style={{ color: task.note ? 'var(--navy-primary)' : 'rgba(26, 77, 143, 0.4)' }} // 노트가 있으면 진한 색
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--navy-primary)';
                    e.currentTarget.style.backgroundColor = 'rgba(168, 200, 225, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = task.note ? 'var(--navy-primary)' : 'rgba(26, 77, 143, 0.4)';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <StickyNote size={16} />
                </Button>
              </div>
            );
          })}
        </div>
      )}
      
      {/* 태스크 노트 편집 다이얼로그 - 태스크를 선택했을 때 표시 */}
      {selectedTask && (
        <TaskNoteDialog
          isOpen={true}
          onClose={() => setSelectedTask(null)}
          taskTitle={selectedTask.title}
          currentNote={selectedTask.note || ''}
          onSaveNote={(note) => updateTaskNote(selectedTask.id, note)}
        />
      )}
    </div>
  );
}
