import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { CalendarIcon, Plus } from 'lucide-react';
import { Task, TeamProject } from '../App';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface AddTaskDialogProps {
  onAddTask: (task: Omit<Task, 'id'>) => void;
  compact?: boolean;
  teamProjects?: TeamProject[];
}

export function AddTaskDialog({ onAddTask, compact = false, teamProjects = [] }: AddTaskDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTeamProject, setSelectedTeamProject] = useState<string>('none');

  const handleSubmit = () => {
    if (!title.trim()) return;

    onAddTask({
      title: title.trim(),
      completed: false,
      category: 'personal',
      dueDate: date,
      teamProjectId: selectedTeamProject !== 'none' ? selectedTeamProject : undefined,
    });

    setTitle('');
    setDate(new Date());
    setSelectedTeamProject('none');
    setOpen(false);
  };

  const formatDate = (date?: Date) => {
    if (!date) return '날짜 선택';
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size={compact ? "sm" : "default"}
          className="w-full text-white"
          style={{ backgroundColor: 'var(--navy-primary)' }}
        >
          <Plus className={compact ? "w-3 h-3 mr-1" : "w-4 h-4 mr-2"} />
          {compact ? "일정 추가" : "개인일정 추가"}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle style={{ color: 'var(--navy-primary)' }}>일정 추가</DialogTitle>
          <DialogDescription>
            새로운 개인일정을 추가하세요
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="title" style={{ color: 'var(--navy-primary)' }}>일정 제목</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="일정 제목을 입력하세요"
            />
          </div>
          <div className="grid gap-2">
            <Label style={{ color: 'var(--navy-primary)' }}>날짜</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left"
                  style={{ 
                    borderColor: 'rgba(26, 77, 143, 0.3)',
                    color: 'var(--navy-primary)'
                  }}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {formatDate(date)}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          {teamProjects.length > 0 && (
            <div className="grid gap-2">
              <Label style={{ color: 'var(--navy-primary)' }}>팀 프로젝트</Label>
              <Select
                value={selectedTeamProject}
                onValueChange={setSelectedTeamProject}
              >
                <SelectTrigger
                  className="w-full"
                  style={{ 
                    borderColor: 'rgba(26, 77, 143, 0.3)',
                    color: 'var(--navy-primary)'
                  }}
                >
                  <SelectValue placeholder="팀 프로젝트 선택">
                    {selectedTeamProject !== 'none' ? teamProjects.find(project => project.id === selectedTeamProject)?.name : '팀 프로젝트 선택'}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">팀 프로젝트 선택</SelectItem>
                  {teamProjects.map(project => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            style={{ 
              borderColor: 'rgba(26, 77, 143, 0.3)',
              color: 'var(--navy-primary)'
            }}
          >
            취소
          </Button>
          <Button
            onClick={handleSubmit}
            className="text-white"
            style={{ backgroundColor: 'var(--navy-primary)' }}
          >
            추가
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}