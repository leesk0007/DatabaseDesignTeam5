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
import { Users, Plus, Trash2 } from 'lucide-react';
import { TeamMember } from '../App';

interface TeamMembersDialogProps {
  teamId: string;
  teamName: string;
  members: TeamMember[];
  onAddMember: (teamId: string, userId: string, name: string) => void;
  onRemoveMember: (teamId: string, memberId: string) => void;
  triggerButtonText?: string;
  triggerButtonVariant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
}

export function TeamMembersDialog({
  teamId,
  teamName,
  members,
  onAddMember,
  onRemoveMember,
  triggerButtonText = "관리",
  triggerButtonVariant = "ghost"
}: TeamMembersDialogProps) {
  const [open, setOpen] = useState(false);
  const [newMemberUserId, setNewMemberUserId] = useState('');
  const [newMemberName, setNewMemberName] = useState('');

  const handleAddMember = () => {
    if (!newMemberUserId.trim() || !newMemberName.trim()) return;

    onAddMember(teamId, newMemberUserId.trim(), newMemberName.trim());
    setNewMemberUserId('');
    setNewMemberName('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant={triggerButtonVariant}
          size="sm"
          className="w-full mt-2"
          style={{
            color: triggerButtonVariant === 'ghost' ? 'var(--navy-primary)' : undefined,
            borderColor: triggerButtonVariant === 'ghost' ? 'rgba(26, 77, 143, 0.2)' : undefined,
            border: triggerButtonVariant === 'ghost' ? '1px solid' : undefined
          }}
          onMouseEnter={(e) => {
            if (triggerButtonVariant === 'ghost') {
              e.currentTarget.style.backgroundColor = 'var(--blue-lightest)';
            }
          }}
          onMouseLeave={(e) => {
            if (triggerButtonVariant === 'ghost') {
              e.currentTarget.style.backgroundColor = 'transparent';
            }
          }}
        >
          <Users className="w-4 h-4 mr-2" />
          {triggerButtonText}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle style={{ color: 'var(--navy-primary)' }}>
            {teamName} - 팀원 관리
          </DialogTitle>
          <DialogDescription>
            팀원을 추가하거나 제거할 수 있습니다
          </DialogDescription>
        </DialogHeader>

        {/* 현재 팀원 목록 */}
        <div className="py-4">
          <h3 className="text-sm mb-3" style={{ color: 'var(--navy-primary)' }}>
            현재 팀원 ({members.length}명)
          </h3>
          {members.length === 0 ? (
            <div
              className="text-center py-6 rounded-lg text-sm"
              style={{
                backgroundColor: 'var(--blue-lightest)',
                color: 'rgba(26, 77, 143, 0.6)'
              }}
            >
              팀원이 없습니다
            </div>
          ) : (
            <div className="space-y-2">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-3 rounded-lg border"
                  style={{
                    backgroundColor: 'var(--blue-lightest)',
                    borderColor: 'rgba(26, 77, 143, 0.2)'
                  }}
                >
                  <div>
                    <div style={{ color: 'var(--navy-primary)' }}>
                      {member.name}
                    </div>
                    <div className="text-xs" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                      {member.userId}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRemoveMember(teamId, member.id)}
                    className="hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 팀원 추가 */}
        <div className="border-t pt-4" style={{ borderColor: 'rgba(26, 77, 143, 0.1)' }}>
          <h3 className="text-sm mb-3" style={{ color: 'var(--navy-primary)' }}>
            새 팀원 추가
          </h3>
          <div className="grid gap-3">
            <div className="grid gap-2">
              <Label htmlFor="userId" style={{ color: 'var(--navy-primary)' }}>
                사용자 ID
              </Label>
              <Input
                id="userId"
                value={newMemberUserId}
                onChange={(e) => setNewMemberUserId(e.target.value)}
                placeholder="예: user123"
                style={{ borderColor: 'rgba(26, 77, 143, 0.2)' }}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="memberName" style={{ color: 'var(--navy-primary)' }}>
                이름
              </Label>
              <Input
                id="memberName"
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                placeholder="예: 홍길동"
                style={{ borderColor: 'rgba(26, 77, 143, 0.2)' }}
              />
            </div>
            <Button
              onClick={handleAddMember}
              className="w-full text-white gap-2"
              style={{ backgroundColor: 'var(--navy-primary)' }}
              disabled={!newMemberUserId.trim() || !newMemberName.trim()}
            >
              <Plus className="w-4 h-4" />
              팀원 추가
            </Button>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button
            onClick={() => setOpen(false)}
            className="text-white"
            style={{ backgroundColor: 'var(--navy-primary)' }}
          >
            닫기
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
