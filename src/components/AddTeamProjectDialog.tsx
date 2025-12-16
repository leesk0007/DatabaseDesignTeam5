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
import { Plus } from 'lucide-react';

interface AddTeamProjectDialogProps {
  onAddTeamProject: (name: string) => void;
}

export function AddTeamProjectDialog({ onAddTeamProject }: AddTeamProjectDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) return;

    onAddTeamProject(name.trim());
    setName('');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="w-full"
          style={{ 
            borderColor: 'var(--navy-primary)',
            color: 'var(--navy-primary)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--blue-lightest)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <Plus className="w-4 h-4 mr-2" />
          팀프로젝트 추가
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle style={{ color: 'var(--navy-primary)' }}>팀프로젝트 추가</DialogTitle>
          <DialogDescription>
            새로운 팀프로젝트를 추가하세요
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name" style={{ color: 'var(--navy-primary)' }}>프로젝트 이름</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="프로젝트 이름을 입력하세요"
            />
          </div>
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
