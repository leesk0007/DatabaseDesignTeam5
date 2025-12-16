import { ArrowLeft, Video, FileText, ClipboardList, Circle, CheckCircle2, Clock, ChevronDown, Plus, FolderOpen } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useState } from 'react';
import { Course, CourseItem } from '../types/index';

type ViewTab = 'all' | 'lecture' | 'assignment' | 'quiz' | 'material';

interface CourseDetailViewProps {
  course: Course;
  items: CourseItem[];
  onBack: () => void;
  onToggleItem: (itemId: string) => void;
  onAddItem: (item: Omit<CourseItem, 'id'>) => void;
  onUpdateNote: (itemId: string, note: string) => void;
  onToggleWatched: (itemId: string) => void;
  onSelectItem: (itemId: string) => void;
}

export function CourseDetailView({
  course,
  items,
  onBack,
  onToggleItem,
  onAddItem,
  onUpdateNote,
  onToggleWatched,
  onSelectItem,
}: CourseDetailViewProps) {
  const [selectedWeek, setSelectedWeek] = useState<number | 'all'>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isMaterialDialogOpen, setIsMaterialDialogOpen] = useState(false);
  const [newItemType, setNewItemType] = useState<'lecture' | 'assignment' | 'quiz' | 'material'>('lecture');
  const [newItemWeek, setNewItemWeek] = useState('1');
  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemDueDate, setNewItemDueDate] = useState('');

  const filteredItems = selectedWeek === 'all'
    ? items.filter(item => item.type !== 'material')
    : items.filter(item => item.week === selectedWeek && item.type !== 'material');

  const getLectureItems = () => filteredItems.filter(item => item.type === 'lecture');
  const getAssignmentItems = () => filteredItems.filter(item => item.type === 'assignment');
  const getQuizItems = () => filteredItems.filter(item => item.type === 'quiz');

  const getAttendanceRate = (): number => {
    const lectureItems = items.filter(item => item.type === 'lecture');
    if (lectureItems.length === 0) return 0;

    const watchedCount = lectureItems.filter(item => item.watched).length;
    return Math.round((watchedCount / lectureItems.length) * 100);
  };

  const getAttendanceStats = () => {
    const lectureItems = items.filter(item => item.type === 'lecture');
    const totalLectures = lectureItems.length;

    // 현재 주차 계산 (가장 최근에 출석한 주차를 기준으로)
    const watchedWeeks = lectureItems.filter(item => item.watched).map(item => item.week);
    const currentWeek = watchedWeeks.length > 0 ? Math.max(...watchedWeeks) : 0;

    // 출석: watched가 true인 강의
    const attended = lectureItems.filter(item => item.watched).length;

    // 결석: watched가 false이고 현재 주차 이하인 강의
    const absent = lectureItems.filter(item => !item.watched && item.week <= currentWeek).length;

    // 미정: watched가 false이고 현재 주차보다 큰 강의
    const pending = lectureItems.filter(item => !item.watched && item.week > currentWeek).length;

    return { attended, absent, pending, total: totalLectures };
  };

  // 주차별 출석 상태 계산
  const getWeekStatus = (week: number): 'attended' | 'absent' | 'pending' => {
    const weekLectures = items.filter(item => item.week === week && item.type === 'lecture');

    if (weekLectures.length === 0) return 'pending';

    const hasWatched = weekLectures.some(lecture => lecture.watched === true);
    const hasNotWatched = weekLectures.some(lecture => lecture.watched === false);

    if (hasWatched) return 'attended';
    if (hasNotWatched) return 'absent';
    return 'pending';
  };

  // 주차 버튼 색상 가져오기
  const getWeekButtonStyle = (week: number) => {
    const status = getWeekStatus(week);
    const isSelected = selectedWeek === week;

    let backgroundColor = 'white';
    let color = 'var(--navy-primary)';
    let borderColor = 'rgba(26, 77, 143, 0.2)';
    let borderWidth = '1px';

    if (status === 'attended') {
      backgroundColor = isSelected ? 'var(--navy-primary)' : 'var(--blue-light)';
      color = isSelected ? 'white' : 'var(--navy-primary)';
      borderColor = 'var(--navy-primary)';
    } else if (status === 'absent') {
      backgroundColor = isSelected ? '#d32f2f' : 'rgba(255, 77, 77, 0.2)';
      color = isSelected ? 'white' : '#d32f2f';
      borderColor = '#d32f2f';
    } else {
      backgroundColor = isSelected ? 'var(--navy-primary)' : 'white';
      color = isSelected ? 'white' : 'var(--navy-primary)';
      borderColor = isSelected ? 'var(--navy-primary)' : 'rgba(26, 77, 143, 0.2)';
    }

    if (isSelected) {
      borderWidth = '2px';
    }

    return { backgroundColor, color, borderColor, borderWidth };
  };

  const handleAddItem = () => {
    if (!newItemTitle.trim()) return;

    onAddItem({
      courseId: course.id,
      week: parseInt(newItemWeek),
      type: newItemType,
      title: newItemTitle,
      dueDate: newItemDueDate ? new Date(newItemDueDate) : undefined,
      completed: false,
      watched: newItemType === 'lecture' ? false : undefined,
    });

    setNewItemTitle('');
    setNewItemDueDate('');
    setIsAddDialogOpen(false);
  };

  const getTypeIcon = (type: 'lecture' | 'assignment' | 'quiz' | 'material') => {
    switch (type) {
      case 'lecture':
        return <Video className="w-4 h-4" />;
      case 'assignment':
        return <FileText className="w-4 h-4" />;
      case 'quiz':
        return <ClipboardList className="w-4 h-4" />;
      case 'material':
        return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: 'lecture' | 'assignment' | 'quiz' | 'material') => {
    switch (type) {
      case 'lecture':
        return '온라인 강의';
      case 'assignment':
        return '과제';
      case 'quiz':
        return '퀴즈';
      case 'material':
        return '자료';
    }
  };

  const renderItem = (item: CourseItem) => (
    <button
      key={item.id}
      onClick={() => onSelectItem(item.id)}
      className="w-full p-4 rounded-lg mb-2 border transition-all hover:shadow-md text-left"
      style={{
        backgroundColor: 'white',
        borderColor: 'rgba(26, 77, 143, 0.1)',
      }}
    >
      <div className="flex items-start gap-3">
        {item.type !== 'material' && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (item.type === 'lecture') {
                onToggleWatched(item.id);
              } else {
                onToggleItem(item.id);
              }
            }}
            className="mt-1"
          >
            {(item.type === 'lecture' ? item.watched : item.completed) ? (
              <CheckCircle2 className="w-5 h-5" style={{ color: 'var(--navy-primary)' }} />
            ) : (
              <Circle className="w-5 h-5" style={{ color: 'rgba(26, 77, 143, 0.3)' }} />
            )}
          </button>
        )}

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span style={{ color: 'var(--navy-primary)' }}>
              {getTypeIcon(item.type)}
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded"
              style={{
                backgroundColor: 'var(--blue-light)',
                color: 'var(--navy-primary)'
              }}
            >
              {item.week}주차
            </span>
            <span
              className="text-xs px-2 py-0.5 rounded"
              style={{
                backgroundColor: 'var(--blue-lighter)',
                color: 'var(--navy-primary)'
              }}
            >
              {getTypeLabel(item.type)}
            </span>
            {item.type !== 'material' && (item.type === 'lecture' ? item.watched : item.completed) && (
              <span
                className="text-xs px-2 py-0.5 rounded"
                style={{
                  backgroundColor: '#4caf50',
                  color: 'white'
                }}
              >
                {item.type === 'lecture' ? '시청완료' : '제출완료'}
              </span>
            )}
          </div>

          <div className="mb-2">
            <p style={{ color: 'var(--navy-primary)' }}>{item.title}</p>
            {item.dueDate && (
              <div className="flex items-center gap-1 mt-1 text-xs" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                <Clock className="w-3 h-3" />
                <span>{item.dueDate.toLocaleDateString('ko-KR')}</span>
              </div>
            )}
          </div>

          {item.note && (
            <div
              className="text-sm p-2 rounded mt-2"
              style={{
                backgroundColor: 'var(--blue-lightest)',
                color: 'var(--navy-primary)'
              }}
            >
              {item.note}
            </div>
          )}
        </div>
      </div>
    </button>
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden" style={{ backgroundColor: 'var(--blue-lightest)' }}>
      {/* 헤더 */}
      <div className="p-6 border-b" style={{ backgroundColor: 'white', borderColor: 'rgba(26, 77, 143, 0.1)' }}>
        <div className="flex items-center justify-between mb-4">
          <Button
            variant="ghost"
            onClick={onBack}
            className="gap-2"
            style={{ color: 'var(--navy-primary)' }}
          >
            <ArrowLeft className="w-4 h-4" />
            뒤로 가기
          </Button>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button
                className="gap-2 text-white"
                style={{ backgroundColor: 'var(--navy-primary)' }}
              >
                <Plus className="w-4 h-4" />
                항목 추가
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle style={{ color: 'var(--navy-primary)' }}>새 항목 추가</DialogTitle>
                <DialogDescription style={{ color: 'rgba(26, 77, 143, 0.5)' }}>
                  강의, 과제, 퀴즈를 추가할 수 있습니다.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label style={{ color: 'var(--navy-primary)' }}>유형</Label>
                  <Select value={newItemType} onValueChange={(value: any) => setNewItemType(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lecture">온라인 강의</SelectItem>
                      <SelectItem value="assignment">과제</SelectItem>
                      <SelectItem value="quiz">퀴즈</SelectItem>
                      <SelectItem value="material">자료</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label style={{ color: 'var(--navy-primary)' }}>주차</Label>
                  <Input
                    type="number"
                    min="1"
                    max={course.totalWeeks}
                    value={newItemWeek}
                    onChange={(e) => setNewItemWeek(e.target.value)}
                    style={{ borderColor: 'rgba(26, 77, 143, 0.2)' }}
                  />
                </div>

                <div>
                  <Label style={{ color: 'var(--navy-primary)' }}>제목</Label>
                  <Input
                    value={newItemTitle}
                    onChange={(e) => setNewItemTitle(e.target.value)}
                    placeholder="제목을 입력하세요"
                    style={{ borderColor: 'rgba(26, 77, 143, 0.2)' }}
                  />
                </div>

                {newItemType !== 'lecture' && (
                  <div>
                    <Label style={{ color: 'var(--navy-primary)' }}>마감일</Label>
                    <Input
                      type="date"
                      value={newItemDueDate}
                      onChange={(e) => setNewItemDueDate(e.target.value)}
                      style={{ borderColor: 'rgba(26, 77, 143, 0.2)' }}
                    />
                  </div>
                )}

                <Button
                  onClick={handleAddItem}
                  className="w-full text-white"
                  style={{ backgroundColor: 'var(--navy-primary)' }}
                >
                  추가
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <h1 className="text-2xl mb-2" style={{ color: 'var(--navy-primary)' }}>
          {course.name}
        </h1>
        <p style={{ color: 'rgba(26, 77, 143, 0.7)' }}>{course.professor}</p>

        {/* 출석 현황 */}
        <div
          className="mt-4 p-4 rounded-lg"
          style={{ backgroundColor: 'var(--blue-lightest)' }}
        >
          <div className="mb-3">
            <span style={{ color: 'var(--navy-primary)' }}>출석 현황</span>
          </div>
          <div className="grid grid-cols-4 gap-3 text-center">
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'white' }}>
              <div className="text-sm mb-1" style={{ color: 'rgba(26, 77, 143, 0.7)' }}>출석</div>
              <div className="text-xl" style={{ color: 'var(--navy-primary)' }}>
                {getAttendanceStats().attended}회
              </div>
            </div>
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'white' }}>
              <div className="text-sm mb-1" style={{ color: 'rgba(26, 77, 143, 0.7)' }}>결석</div>
              <div className="text-xl" style={{ color: '#d32f2f' }}>
                {getAttendanceStats().absent}회
              </div>
            </div>
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'white' }}>
              <div className="text-sm mb-1" style={{ color: 'rgba(26, 77, 143, 0.7)' }}>미정</div>
              <div className="text-xl" style={{ color: 'rgba(26, 77, 143, 0.5)' }}>
                {getAttendanceStats().pending}회
              </div>
            </div>
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'white' }}>
              <div className="text-sm mb-1" style={{ color: 'rgba(26, 77, 143, 0.7)' }}>전체</div>
              <div className="text-xl" style={{ color: 'var(--navy-primary)' }}>
                {getAttendanceStats().total}회
              </div>
            </div>
          </div>
        </div>

        {/* 주차 필터 */}
        <div className="mt-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm" style={{ color: 'var(--navy-primary)' }}>주차 선택</span>
            <Dialog open={isMaterialDialogOpen} onOpenChange={setIsMaterialDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 ml-auto"
                  style={{
                    borderColor: 'var(--navy-primary)',
                    color: 'var(--navy-primary)'
                  }}
                >
                  <FolderOpen className="w-4 h-4" />
                  강의자료 보기
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle style={{ color: 'var(--navy-primary)' }}>강의자료</DialogTitle>
                  <DialogDescription style={{ color: 'rgba(26, 77, 143, 0.5)' }}>
                    주차별 강의자료를 확인할 수 있습니다.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  {Array.from({ length: course.totalWeeks }, (_, i) => i + 1).map((week) => {
                    const weekMaterials = items.filter(item => item.type === 'material' && item.week === week);
                    if (weekMaterials.length === 0) return null;

                    return (
                      <div
                        key={week}
                        className="p-4 rounded-lg border"
                        style={{
                          backgroundColor: 'var(--blue-lightest)',
                          borderColor: 'rgba(26, 77, 143, 0.2)'
                        }}
                      >
                        <div className="mb-3">
                          <span
                            className="text-sm px-2 py-1 rounded"
                            style={{
                              backgroundColor: 'var(--navy-primary)',
                              color: 'white'
                            }}
                          >
                            {week}주차
                          </span>
                        </div>
                        <div className="space-y-2">
                          {weekMaterials.map(material => (
                            <button
                              key={material.id}
                              onClick={() => {
                                onSelectItem(material.id);
                                setIsMaterialDialogOpen(false);
                              }}
                              className="w-full flex items-center gap-3 p-3 rounded-lg transition-all hover:shadow-md text-left"
                              style={{
                                backgroundColor: 'white',
                                borderColor: 'rgba(26, 77, 143, 0.1)',
                              }}
                            >
                              <FileText className="w-5 h-5" style={{ color: 'var(--navy-primary)' }} />
                              <span style={{ color: 'var(--navy-primary)' }}>{material.title}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                  {items.filter(item => item.type === 'material').length === 0 && (
                    <div className="text-center py-12" style={{ color: 'rgba(26, 77, 143, 0.5)' }}>
                      강의자료가 없습니다
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedWeek('all')}
              className="px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all"
              style={{
                backgroundColor: selectedWeek === 'all' ? 'var(--navy-primary)' : 'white',
                color: selectedWeek === 'all' ? 'white' : 'var(--navy-primary)',
                border: `1px solid ${selectedWeek === 'all' ? 'var(--navy-primary)' : 'rgba(26, 77, 143, 0.2)'}`,
              }}
            >
              전체
            </button>
            {Array.from({ length: course.totalWeeks }, (_, i) => i + 1).map((week) => (
              <button
                key={week}
                onClick={() => setSelectedWeek(week)}
                className="px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all"
                style={{
                  ...getWeekButtonStyle(week),
                }}
              >
                {week}주차
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 컨텐츠 */}
      <div className="flex-1 overflow-y-auto p-6">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="all">전체</TabsTrigger>
            <TabsTrigger value="lectures">강의</TabsTrigger>
            <TabsTrigger value="assignments">과제</TabsTrigger>
            <TabsTrigger value="quizzes">퀴즈</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {filteredItems.length === 0 ? (
              <div className="text-center py-12" style={{ color: 'rgba(26, 77, 143, 0.5)' }}>
                항목이 없습니다
              </div>
            ) : (
              filteredItems.map(renderItem)
            )}
          </TabsContent>

          <TabsContent value="lectures">
            {getLectureItems().length === 0 ? (
              <div className="text-center py-12" style={{ color: 'rgba(26, 77, 143, 0.5)' }}>
                온라인 강의가 없습니다
              </div>
            ) : (
              getLectureItems().map(renderItem)
            )}
          </TabsContent>

          <TabsContent value="assignments">
            {getAssignmentItems().length === 0 ? (
              <div className="text-center py-12" style={{ color: 'rgba(26, 77, 143, 0.5)' }}>
                과제가 없습니다
              </div>
            ) : (
              getAssignmentItems().map(renderItem)
            )}
          </TabsContent>

          <TabsContent value="quizzes">
            {getQuizItems().length === 0 ? (
              <div className="text-center py-12" style={{ color: 'rgba(26, 77, 143, 0.5)' }}>
                퀴즈가 없습니다
              </div>
            ) : (
              getQuizItems().map(renderItem)
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}