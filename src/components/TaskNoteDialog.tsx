import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';

interface TaskNoteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  taskTitle: string;
  currentNote: string;
  onSaveNote: (note: string) => void;
}

export function TaskNoteDialog({ isOpen, onClose, taskTitle, currentNote, onSaveNote }: TaskNoteDialogProps) {
  const [note, setNote] = useState(currentNote);

  // currentNote가 변경되면 note 상태 업데이트
  useEffect(() => {
    setNote(currentNote);
  }, [currentNote]);

  const handleSave = () => {
    onSaveNote(note);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-white border-[#003087]/20 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[#003087]">일정 메모</DialogTitle>
          <DialogDescription className="text-[#003087]/70">
            {taskTitle}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="note" className="text-[#003087]">
              메모 내용
            </Label>
            <Textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="메모를 입력하세요..."
              className="min-h-[150px] border-[#B8D4E8] focus:border-[#003087] focus:ring-[#003087]"
            />
          </div>
        </div>
        <DialogFooter className="mt-4 pt-4 border-t border-[#003087]/20">
          <Button
            variant="outline"
            onClick={onClose}
            style={{ 
              borderColor: '#003087', 
              color: '#003087', 
              backgroundColor: 'white',
              minWidth: '80px'
            }}
            className="hover:bg-[#E6F0FA]"
          >
            취소
          </Button>
          <Button
            onClick={handleSave}
            style={{ 
              backgroundColor: '#003087', 
              color: 'white',
              minWidth: '80px'
            }}
            className="hover:bg-[#003087]/90"
          >
            저장
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
