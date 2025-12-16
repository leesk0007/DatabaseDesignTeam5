import { useState } from 'react';
import { Users, Calendar, Trash2 } from 'lucide-react';
import { Task, TeamProject } from '../types/index';
import { MonthlyCalendarView } from './MonthlyCalendarView';
import { AddTeamProjectDialog } from './AddTeamProjectDialog';
import { TeamMembersDialog } from './TeamMembersDialog';

interface TeamProjectViewProps {
  teamProjects: TeamProject[];
  tasks: Task[];
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  onAddTeamProject: (name: string) => void;
  onRemoveTeamProject?: (teamId: string) => void;
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onAddTeamMember?: (teamId: string, userId: string, name: string) => void;
  onRemoveTeamMember?: (teamId: string, memberId: string) => void;
  toggleTask: (taskId: string) => void;
  selectedTeamProjectId: string | null; // 추가된 prop
}

export function TeamProjectView({
  teamProjects,
  tasks,
  selectedDate,
  onSelectDate,
  onAddTeamProject,
  onRemoveTeamProject,
  onAddTask,
  onAddTeamMember,
  onRemoveTeamMember,
  toggleTask,
  selectedTeamProjectId // 추가된 prop
}: TeamProjectViewProps) {
  // 내부 state 제거 (App.tsx에서 관리)
  // const [selectedTeam, setSelectedTeam] = useState<string | null>(null);

  // 선택된 팀의 일정만 필터링
  // 팀 프로젝트 ID가 없거나 선택된 팀 ID와 일치하지 않는 태스크 제외
  const filteredTasks = tasks.filter(t =>
    t.teamProjectId && t.teamProjectId === selectedTeamProjectId
  );

  return (
    <div className="flex-1 flex h-full">
      {/* 왼쪽 팀 목록 사이드바 제거됨 - App.tsx의 Sidebar로 대체 */}

      {/* 캘린더 */}
      <MonthlyCalendarView
        selectedDate={selectedDate}
        onSelectDate={onSelectDate}
        tasks={filteredTasks}
        teamProjects={teamProjects}
      />
    </div>
  );
}
