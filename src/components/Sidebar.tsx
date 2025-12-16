// 필요한 라이브러리 및 컴포넌트 import
import { ChevronDown, ChevronRight, Users, Plus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Checkbox } from './ui/checkbox';
import { Task, TeamProject, Course, CourseItem } from '../types/index';
import { AddTaskDialog } from './AddTaskDialog';
import { ScrollArea } from './ui/scroll-area';
import { Button } from './ui/button';

import { TaskNoteDialog } from './TaskNoteDialog';
import { AddTeamProjectDialog } from './AddTeamProjectDialog';
import { TeamMembersDialog } from './TeamMembersDialog';

// Sidebar 컴포넌트의 Props 인터페이스 정의
interface SidebarProps {
  tasks: Task[]; // 태스크 목록
  toggleTask: (taskId: string) => void; // 태스크 완료 상태 토글 함수
  addTask: (task: Omit<Task, 'id'>) => void; // 새 태스크 추가 함수
  updateTaskNote: (taskId: string, note: string) => void; // 태스크 노트 업데이트 함수
  teamProjects?: TeamProject[]; // 팀 프로젝트 목록 (선택적)
  courses?: Course[]; // 강의 목록 (선택적)
  courseItems?: CourseItem[]; // 강의 자료 목록 (선택적)
  onSelectCourse?: (courseId: string) => void; // 강의 선택 핸들러 (선택적)
  onSelectItem?: (itemId: string) => void; // 강의 자료 선택 핸들러 (선택적) - 강의/과제/퀴즈 상세로 이동
  selectedDate?: Date | null; // 선택된 날짜 (선택적) - 날짜가 선택되면 해당 날짜의 일정만 표시
  isTeamProjectMode?: boolean; // 팀 프로젝트 모드 여부 (선택적)
  onAddTeamProject?: (name: string) => void; // 팀 프로젝트 추가 핸들러 (선택적)
  onAddTeamMember?: (teamId: string, userId: string, name: string) => void; // 팀원 추가 핸들러 (선택적)
  onRemoveTeamMember?: (teamId: string, memberId: string) => void; // 팀원 제거 핸들러 (선택적)
  selectedTeamProjectId?: string | null; // 선택된 팀 프로젝트 ID (선택적)
  onSelectTeamProject?: (teamId: string) => void; // 팀 프로젝트 선택 핸들러 (선택적)
}

// 사이드바 컴포넌트 - 태스크 목록과 카테고리별 섹션을 표시
export function Sidebar({
  tasks,
  toggleTask,
  addTask,
  updateTaskNote,
  teamProjects = [],
  courses,
  courseItems = [],
  onSelectCourse,
  onSelectItem,
  selectedDate,
  isTeamProjectMode = false,
  onAddTeamProject,
  onAddTeamMember,
  onRemoveTeamMember,
  selectedTeamProjectId,
  onSelectTeamProject
}: SidebarProps) {
  // 사이드바 접기/펼치기 상태 (현재는 사용하지 않음)
  const [isCollapsed, setIsCollapsed] = useState(false);

  // 메모 다이얼로그를 위한 선택된 태스크 상태
  const [selectedTaskForNote, setSelectedTaskForNote] = useState<Task | null>(null);
  const [currentNote, setCurrentNote] = useState<string>('');

  // 선택된 태스크가 변경되면 메모 내용 업데이트
  useEffect(() => {
    if (selectedTaskForNote) {
      setCurrentNote(selectedTaskForNote.note || '');
    }
  }, [selectedTaskForNote]);

  // 각 섹션의 열림/닫힘 상태 관리
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    teamProjects: true, // 팀프로젝트 섹션 기본값: 열림
    assignment: true, // 과제 섹션 기본값: 열림
    quiz: true, // 퀴즈 섹션 기본값: 열림
    lecture: true, // 강의 섹션 기본값: 열림
    personal: true, // 개인일정 섹션 기본값: 열림
    deadline: true, // 마감임박 섹션 기본값: 열림
  });

  // 섹션 열림/닫힘 토글 함수
  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // 선택된 날짜의 태스크 필터링 함수
  const getTasksForSelectedDate = (tasks: Task[], date: Date | null | undefined): Task[] => {
    if (!date) return tasks; // 날짜가 선택되지 않았으면 모든 태스크 반환

    return tasks.filter(task => {
      if (!task.dueDate) return false; // 마감일이 없으면 제외
      // 년, 월, 일이 모두 일치하는 태스크만 반환
      return (
        task.dueDate.getFullYear() === date.getFullYear() &&
        task.dueDate.getMonth() === date.getMonth() &&
        task.dueDate.getDate() === date.getDate()
      );
    });
  };

  // 선택된 날짜에 해당하는 태스크만 필터링
  const filteredTasks = getTasksForSelectedDate(tasks, selectedDate);

  // 카테고리별 태스크 필터링
  const assignmentTasks = filteredTasks.filter(t => t.category === 'assignment'); // 과제 태스크
  const quizTasks = filteredTasks.filter(t => t.category === 'quiz'); // 퀴즈 태스크
  const lectureTasks = filteredTasks.filter(t => t.category === 'lecture'); // 강의 태스크
  const personalTasks = filteredTasks.filter(t => t.category === 'personal'); // 개인일정 태스크

  // 마감임박 태스크 필터링: 7일 이내 마감인 미완료 과제와 퀴즈만
  const deadlineTasks = tasks.filter(t => {
    if (!t.dueDate) return false; // 마감일이 없으면 제외
    if (t.completed) return false; // 완료된 태스크 제외

    const today = new Date();
    today.setHours(0, 0, 0, 0); // 오늘 날짜의 시작 시간으로 설정

    const dueDate = new Date(t.dueDate);
    dueDate.setHours(0, 0, 0, 0); // 마감일의 시작 시간으로 설정

    // 마감일까지 남은 일수 계산
    const diff = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff >= 0 && diff <= 7; // 0일~7일 이내인 태스크만 포함
  });

  // 마감일까지 남은 일수 계산 함수
  const getDaysUntil = (date?: Date) => {
    if (!date) return '';
    const today = new Date();
    const diff = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'D-day'; // 당일인 경우
    return diff >= 0 ? `D-${diff}` : ''; // 양수면 D-날짜, 음수면 빈 문자열
  };

  // Task를 CourseItem과 매핑하는 함수 (날짜, 타입, 강의명으로 매칭)
  const findCourseItemByTask = (task: Task): CourseItem | null => {
    if (!courseItems || courseItems.length === 0) return null;

    // Task의 category를 CourseItem의 type으로 변환
    let itemType: 'lecture' | 'assignment' | 'quiz' | null = null;
    if (task.category === 'lecture') itemType = 'lecture';
    else if (task.category === 'assignment') itemType = 'assignment';
    else if (task.category === 'quiz') itemType = 'quiz';

    if (!itemType) return null;

    // 같은 타입인 CourseItem들만 필터링
    const sameTypeItems = courseItems.filter(item => item.type === itemType);
    if (sameTypeItems.length === 0) return null;

    // 1순위: Task 제목이 CourseItem 제목에 포함되거나 그 반대인 경우
    const exactTitleMatch = sameTypeItems.find(item =>
      item.title.includes(task.title) || task.title.includes(item.title)
    );
    if (exactTitleMatch) return exactTitleMatch;

    // 2순위: 강의명 기반 매칭 (Task 제목에서 강의명 추출)
    for (const course of courses || []) {
      if (task.title.includes(course.name)) {
        // 같은 강의의 같은 타입인 항목 찾기
        const courseMatchedItems = sameTypeItems.filter(item => item.courseId === course.id);

        // Task 제목에서 주차 추출 시도 (예: "데이터베이스 설계 4주차" -> 4)
        const weekMatch = task.title.match(/(\d+)주차/);
        if (weekMatch) {
          const week = parseInt(weekMatch[1]);
          const weekMatched = courseMatchedItems.find(item => item.week === week);
          if (weekMatched) return weekMatched;
        }

        // 주차 매칭이 안되면 같은 날짜인 항목 찾기
        if (task.dueDate) {
          const sameDateItems = courseMatchedItems.filter(item => {
            if (!item.dueDate) return false;
            const taskDate = task.dueDate;
            const itemDate = item.dueDate;
            return (
              taskDate.getFullYear() === itemDate.getFullYear() &&
              taskDate.getMonth() === itemDate.getMonth() &&
              taskDate.getDate() === itemDate.getDate()
            );
          });
          if (sameDateItems.length > 0) return sameDateItems[0];
        }

        // 날짜 매칭도 안되면 첫 번째 항목 반환
        if (courseMatchedItems.length > 0) return courseMatchedItems[0];
      }
    }

    // 3순위: 같은 날짜에 같은 타입인 CourseItem 찾기
    if (task.dueDate) {
      const sameDateItems = sameTypeItems.filter(item => {
        if (!item.dueDate) return false;
        const taskDate = task.dueDate;
        const itemDate = item.dueDate;
        return (
          taskDate.getFullYear() === itemDate.getFullYear() &&
          taskDate.getMonth() === itemDate.getMonth() &&
          taskDate.getDate() === itemDate.getDate()
        );
      });

      if (sameDateItems.length > 0) {
        return sameDateItems[0];
      }
    }

    // 4순위: 부분 제목 매칭 (키워드 기반)
    const keywords = task.title.split(' ');
    for (const item of sameTypeItems) {
      const itemKeywords = item.title.split(' ');
      // 공통 키워드가 있으면 매칭
      const commonKeywords = keywords.filter(kw =>
        itemKeywords.some(ikw => ikw.includes(kw) || kw.includes(ikw))
      );
      if (commonKeywords.length > 0) {
        return item;
      }
    }

    return null;
  };

  // 태스크 클릭 핸들러
  const handleTaskClick = (task: Task, e: React.MouseEvent) => {
    // Checkbox 클릭은 이벤트 전파 중지 (완료 토글만 실행)
    if ((e.target as HTMLElement).closest('[role="checkbox"]')) {
      return;
    }

    // 개인일정 또는 팀프로젝트인 경우 메모 다이얼로그 열기
    if (task.category === 'personal' || task.teamProjectId) {
      setSelectedTaskForNote(task);
      return;
    }

    // 강의, 과제, 퀴즈인 경우 해당 CourseItem 찾아서 상세 페이지로 이동
    if (task.category === 'lecture' || task.category === 'assignment' || task.category === 'quiz') {
      const courseItem = findCourseItemByTask(task);
      if (courseItem && onSelectItem) {
        onSelectItem(courseItem.id);
      } else {
        // 매칭되지 않은 경우 콘솔에 로그 출력 (디버깅용)
        console.log('CourseItem을 찾을 수 없습니다:', {
          taskTitle: task.title,
          taskCategory: task.category,
          taskDueDate: task.dueDate,
          availableCourseItems: courseItems.filter(item => {
            let itemType: 'lecture' | 'assignment' | 'quiz' | null = null;
            if (task.category === 'lecture') itemType = 'lecture';
            else if (task.category === 'assignment') itemType = 'assignment';
            else if (task.category === 'quiz') itemType = 'quiz';
            return item.type === itemType;
          }).map(item => ({ id: item.id, title: item.title, dueDate: item.dueDate }))
        });
      }
      return;
    }
  };

  return (
    <div className="w-64 bg-white flex flex-col h-full" style={{ borderRight: '1px solid rgba(26, 77, 143, 0.2)' }}>
      {/* 상단 버튼 영역 - 고정 영역 */}
      <div className="flex-shrink-0 p-3 space-y-2" style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.2)' }}>
        {/* 선택된 날짜 표시 */}
        {selectedDate && (
          <div className="px-2 py-2 mb-2 rounded-lg text-center" style={{ backgroundColor: 'var(--blue-lightest)' }}>
            <p className="text-sm font-semibold" style={{ color: 'var(--navy-primary)' }}>
              {(() => {
                const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
                const month = selectedDate.getMonth() + 1;
                const day = selectedDate.getDate();
                const dayOfWeek = days[selectedDate.getDay()];
                return `${month}월 ${day}일 ${dayOfWeek}`;
              })()}
            </p>
          </div>
        )}
        {/* 일정 추가 다이얼로그 버튼 */}
        <AddTaskDialog onAddTask={addTask} compact />

        {/* 팀 프로젝트 모드일 때만 팀 프로젝트 추가 버튼 표시 */}
        {isTeamProjectMode && onAddTeamProject && (
          <div className="pt-2">
            <AddTeamProjectDialog onAddTeamProject={onAddTeamProject} />
          </div>
        )}
      </div>

      {/* 스크롤 가능한 섹션들 */}
      <ScrollArea className="flex-1 min-h-0">
        {/* 팀 프로젝트 모드일 때는 팀프로젝트 섹션만 표시 */}
        {isTeamProjectMode ? (
          <div style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.2)' }}>
            <div className="px-4 py-3">
              <h3 className="text-sm font-semibold mb-3" style={{ color: 'var(--navy-primary)' }}>팀 프로젝트</h3>
              <div className="space-y-2">
                {teamProjects.length === 0 ? (
                  <p className="text-sm py-2" style={{ color: 'rgba(26, 77, 143, 0.4)' }}>팀 프로젝트가 없습니다</p>
                ) : (
                  teamProjects.map(project => {
                    const isSelected = selectedTeamProjectId === project.id;
                    return (
                      <div key={project.id} className="space-y-2">
                        <div
                          className={`flex items-center justify-between gap-2 p-2 rounded transition-colors ${onSelectTeamProject ? 'cursor-pointer' : ''}`}
                          style={{
                            backgroundColor: isSelected ? 'var(--navy-primary)' : 'var(--blue-lightest)',
                            color: isSelected ? 'white' : 'var(--navy-primary)'
                          }}
                          onClick={() => onSelectTeamProject?.(project.id)}
                        >
                          <span className="text-sm font-medium flex-1 min-w-0 truncate" style={{ color: isSelected ? 'white' : 'var(--navy-primary)' }}>
                            {project.name}
                          </span>
                          {onAddTeamMember && onRemoveTeamMember && (
                            <div className="flex-shrink-0" onClick={(e) => e.stopPropagation()}>
                              <TeamMembersDialog
                                teamId={project.id}
                                teamName={project.name}
                                members={project.members}
                                onAddMember={onAddTeamMember}
                                onRemoveMember={onRemoveTeamMember}
                                triggerButtonText="관리"
                                triggerButtonVariant={isSelected ? "secondary" : "default"}
                              />
                            </div>
                          )}
                        </div>

                        {/* 해당 팀의 태스크 표시 */}
                        {(() => {
                          const teamTasks = filteredTasks.filter(t => t.teamProjectId === project.id);
                          if (teamTasks.length === 0) return null;
                          return (
                            <div className="space-y-1 pl-2">
                              {teamTasks.map(task => (
                                <div
                                  key={task.id}
                                  className="flex items-center gap-2 py-1 cursor-pointer hover:bg-opacity-50 rounded transition-colors"
                                  style={{ backgroundColor: 'transparent' }}
                                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
                                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                  onClick={(e) => handleTaskClick(task, e)}
                                >
                                  <Checkbox
                                    checked={task.completed}
                                    onCheckedChange={() => toggleTask(task.id)}
                                  />
                                  <span className={`text-xs ${task.completed ? 'line-through' : ''}`} style={{ color: task.completed ? 'rgba(26, 77, 143, 0.4)' : 'var(--navy-primary)' }}>
                                    {task.title}
                                  </span>
                                </div>
                              ))}
                            </div>
                          );
                        })()}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* 팀프로젝트 섹션 */}
            <div style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.2)' }}>
              <button
                onClick={() => toggleSection('teamProjects')}
                className="w-full px-4 py-3 flex items-center gap-2 transition-colors"
                style={{ color: 'var(--navy-primary)' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                {/* 접기/펼치기 아이콘 */}
                {openSections.teamProjects ? (
                  <ChevronDown className="w-4 h-4" style={{ color: 'var(--navy-primary)' }} />
                ) : (
                  <ChevronRight className="w-4 h-4" style={{ color: 'var(--navy-primary)' }} />
                )}
                <span style={{ color: 'var(--navy-primary)' }}>팀프로젝트</span>
              </button>
              {/* 팀프로젝트 목록 표시 */}
              {openSections.teamProjects && (
                <div className="px-4 pb-3">
                  {(() => {
                    const teamTasks = filteredTasks.filter(t => t.teamProjectId);

                    if (teamTasks.length === 0) {
                      return (
                        <p className="text-sm py-2" style={{ color: 'rgba(26, 77, 143, 0.4)' }}>팀프로젝트 일정이 없습니다</p>
                      );
                    }

                    return (
                      <div className="space-y-2">
                        {teamTasks.map(task => {
                          const teamProject = teamProjects.find(tp => tp.id === task.teamProjectId);
                          return (
                            <div
                              key={task.id}
                              className="flex items-center gap-2 py-2 cursor-pointer hover:bg-opacity-50 rounded transition-colors"
                              style={{ backgroundColor: 'transparent' }}
                              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
                              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                              onClick={(e) => handleTaskClick(task, e)}
                            >
                              <Checkbox
                                checked={task.completed}
                                onCheckedChange={() => toggleTask(task.id)}
                              />
                              <div className="flex-1 min-w-0">
                                <span className={`text-sm ${task.completed ? 'line-through' : ''}`} style={{ color: task.completed ? 'rgba(26, 77, 143, 0.4)' : 'var(--navy-primary)' }}>
                                  {teamProject ? `${teamProject.name} - ${task.title}` : task.title}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          </>
        )
        }

        {/* 팀 프로젝트 모드가 아닐 때만 다른 섹션들 표시 */}
        {
          !isTeamProjectMode && (
            <>
              {/* 과제 섹션 */}
              <div style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.2)' }}>
                <button
                  onClick={() => toggleSection('assignment')}
                  className="w-full px-4 py-3 flex items-center gap-2 transition-colors"
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  {openSections.assignment ? (
                    <ChevronDown className="w-4 h-4" style={{ color: 'var(--navy-primary)' }} />
                  ) : (
                    <ChevronRight className="w-4 h-4" style={{ color: 'var(--navy-primary)' }} />
                  )}
                  <span style={{ color: 'var(--navy-primary)' }}>과제</span>
                </button>
                {openSections.assignment && (
                  <div className="px-4 pb-3">
                    {assignmentTasks.length === 0 ? (
                      <p className="text-sm py-2" style={{ color: 'rgba(26, 77, 143, 0.4)' }}>과제가 없습니다</p>
                    ) : (
                      assignmentTasks.map(task => (
                        <div
                          key={task.id}
                          className="flex items-center gap-2 py-2 cursor-pointer hover:bg-opacity-50 rounded transition-colors"
                          style={{ backgroundColor: 'transparent' }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                          onClick={(e) => handleTaskClick(task, e)}
                        >
                          <Checkbox
                            checked={task.completed}
                            onCheckedChange={() => toggleTask(task.id)}
                          />
                          <div className="flex-1 flex items-center gap-2">
                            <span className={`text-sm ${task.completed ? 'line-through' : ''}`} style={{ color: task.completed ? 'rgba(26, 77, 143, 0.4)' : 'var(--navy-primary)' }}>
                              {task.title}
                            </span>
                            {/* 완료된 과제에 완료 배지 표시 */}
                            {task.completed && (
                              <span className="text-xs px-2 py-0.5 rounded text-white" style={{ backgroundColor: 'var(--navy-primary)' }}>
                                완료
                              </span>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* 퀴즈 섹션 */}
              <div style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.2)' }}>
                <button
                  onClick={() => toggleSection('quiz')}
                  className="w-full px-4 py-3 flex items-center gap-2 transition-colors"
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  {openSections.quiz ? (
                    <ChevronDown className="w-4 h-4" style={{ color: 'var(--navy-primary)' }} />
                  ) : (
                    <ChevronRight className="w-4 h-4" style={{ color: 'var(--navy-primary)' }} />
                  )}
                  <span style={{ color: 'var(--navy-primary)' }}>퀴즈</span>
                </button>
                {openSections.quiz && (
                  <div className="px-4 pb-3">
                    {quizTasks.length === 0 ? (
                      <p className="text-sm py-2" style={{ color: 'rgba(26, 77, 143, 0.4)' }}>퀴즈가 없습니다</p>
                    ) : (
                      quizTasks.map(task => (
                        <div
                          key={task.id}
                          className="flex items-center gap-2 py-2 cursor-pointer hover:bg-opacity-50 rounded transition-colors"
                          style={{ backgroundColor: 'transparent' }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                          onClick={(e) => handleTaskClick(task, e)}
                        >
                          <Checkbox
                            checked={task.completed}
                            onCheckedChange={() => toggleTask(task.id)}
                          />
                          <div className="flex-1 flex items-center gap-2">
                            <span className={`text-sm ${task.completed ? 'line-through' : ''}`} style={{ color: task.completed ? 'rgba(26, 77, 143, 0.4)' : 'var(--navy-primary)' }}>
                              {task.title}
                            </span>
                            {/* 완료된 퀴즈에 완료 배지 표시 */}
                            {task.completed && (
                              <span className="text-xs px-2 py-0.5 rounded text-white" style={{ backgroundColor: 'var(--navy-primary)' }}>
                                완료
                              </span>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* 강의 섹션 */}
              <div style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.2)' }}>
                <button
                  onClick={() => toggleSection('lecture')}
                  className="w-full px-4 py-3 flex items-center gap-2 transition-colors"
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  {openSections.lecture ? (
                    <ChevronDown className="w-4 h-4" style={{ color: 'var(--navy-primary)' }} />
                  ) : (
                    <ChevronRight className="w-4 h-4" style={{ color: 'var(--navy-primary)' }} />
                  )}
                  <span style={{ color: 'var(--navy-primary)' }}>강의</span>
                </button>
                {openSections.lecture && (
                  <div className="px-4 pb-3">
                    {lectureTasks.length === 0 ? (
                      <p className="text-sm py-2" style={{ color: 'rgba(26, 77, 143, 0.4)' }}>강의가 없습니다</p>
                    ) : (
                      lectureTasks.map(task => (
                        <div
                          key={task.id}
                          className="flex items-center gap-2 py-2 cursor-pointer hover:bg-opacity-50 rounded transition-colors"
                          style={{ backgroundColor: 'transparent' }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                          onClick={(e) => handleTaskClick(task, e)}
                        >
                          <Checkbox
                            checked={task.completed}
                            onCheckedChange={() => toggleTask(task.id)}
                          />
                          <span className={`text-sm ${task.completed ? 'line-through' : ''}`} style={{ color: task.completed ? 'rgba(26, 77, 143, 0.4)' : 'var(--navy-primary)' }}>
                            {task.title}
                          </span>
                          {/* 완료된 강의에 완료 배지 표시 */}
                          {task.completed && (
                            <span className="text-xs px-2 py-0.5 rounded text-white" style={{ backgroundColor: 'var(--navy-primary)' }}>
                              완료
                            </span>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>

              {/* 개인일정 섹션 */}
              <div style={{ borderBottom: '1px solid rgba(26, 77, 143, 0.2)' }}>
                <button
                  onClick={() => toggleSection('personal')}
                  className="w-full px-4 py-3 flex items-center gap-2 transition-colors"
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  {openSections.personal ? (
                    <ChevronDown className="w-4 h-4" style={{ color: 'var(--navy-primary)' }} />
                  ) : (
                    <ChevronRight className="w-4 h-4" style={{ color: 'var(--navy-primary)' }} />
                  )}
                  <span style={{ color: 'var(--navy-primary)' }}>개인일정</span>
                </button>
                {openSections.personal && (
                  <div className="px-4 pb-3">
                    {personalTasks.length === 0 ? (
                      <p className="text-sm py-2" style={{ color: 'rgba(26, 77, 143, 0.4)' }}>개인일정이 없습니다</p>
                    ) : (
                      personalTasks.map(task => (
                        <div
                          key={task.id}
                          className="flex items-center gap-2 py-2 cursor-pointer hover:bg-opacity-50 rounded transition-colors"
                          style={{ backgroundColor: 'transparent' }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                          onClick={(e) => handleTaskClick(task, e)}
                        >
                          <Checkbox
                            checked={task.completed}
                            onCheckedChange={() => toggleTask(task.id)}
                          />
                          <span className={`text-sm ${task.completed ? 'line-through' : ''}`} style={{ color: task.completed ? 'rgba(26, 77, 143, 0.4)' : 'var(--navy-primary)' }}>
                            {task.title}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </>
          )
        }
      </ScrollArea >

      {/* 하단 고정 영역 - 마감임박 섹션 (팀 프로젝트 모드가 아닐 때만 표시) */}
      {
        !isTeamProjectMode && (
          <div className="flex-shrink-0">
            {/* 마감임박 섹션 - 항상 하단에 고정 */}
            <div style={{ borderTop: '1px solid rgba(26, 77, 143, 0.2)' }}>
              <button
                onClick={() => toggleSection('deadline')}
                className="w-full px-4 py-3 flex items-center gap-2 text-white transition-colors"
                style={{ backgroundColor: 'var(--navy-primary)' }}
              >
                {openSections.deadline ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
                <span>마감임박</span>
              </button>
              {openSections.deadline && (
                <div className="px-4 pb-3 pt-2 max-h-40 overflow-y-auto" style={{ backgroundColor: 'var(--blue-light)' }}>
                  {deadlineTasks.length === 0 ? (
                    <p className="text-sm py-2" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>마감 임박한 일정이 없습니다</p>
                  ) : (
                    deadlineTasks.map(task => (
                      <div key={task.id} className="py-2">
                        <div className="flex items-center gap-2">
                          <Checkbox
                            checked={task.completed}
                            onCheckedChange={() => toggleTask(task.id)}
                          />
                          <div className="flex-1">
                            <p className={`text-sm ${task.completed ? 'line-through' : ''}`} style={{ color: task.completed ? 'rgba(26, 77, 143, 0.4)' : 'var(--navy-primary)' }}>
                              {task.title}
                            </p>
                            {/* 마감일까지 남은 일수 표시 */}
                            <p className="text-xs" style={{ color: 'rgba(26, 77, 143, 0.8)' }}>
                              {getDaysUntil(task.dueDate)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )
      }

      {/* 메모 다이얼로그 */}
      {
        selectedTaskForNote && (
          <TaskNoteDialog
            isOpen={true}
            onClose={() => setSelectedTaskForNote(null)}
            taskTitle={selectedTaskForNote.title}
            currentNote={currentNote}
            onSaveNote={(note) => {
              updateTaskNote(selectedTaskForNote.id, note);
              setSelectedTaskForNote(null);
            }}
          />
        )
      }
    </div >
  );
}
