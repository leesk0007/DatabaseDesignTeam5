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
import { UserPlus } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface AddFriendDialogProps {
  onAddFriend: (userId: string) => void;
}

export function AddFriendDialog({ onAddFriend }: AddFriendDialogProps) {
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState('');

  const handleSubmit = () => {
    if (!userId.trim()) {
      toast.error('사용자 ID를 입력해주세요');
      return;
    }

    onAddFriend(userId.trim());
    toast.success('친구 신청을 보냈습니다');
    setUserId('');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          className="w-full bg-[#003087] hover:bg-[#002366] text-white"
        >
          <UserPlus className="w-4 h-4 mr-2" />
          친구추가
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>친구추가</DialogTitle>
          <DialogDescription>
            친구의 사용자 ID를 입력하여 친구 신청을 보내세요.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="userId">사용자 ID</Label>
            <Input
              id="userId"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="친구의 ID를 입력하세요"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSubmit();
                }
              }}
            />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
          >
            취소
          </Button>
          <Button
            onClick={handleSubmit}
            className="bg-[#003087] hover:bg-[#002366]"
          >
            친구신청
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
