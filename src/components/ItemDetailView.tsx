import { ArrowLeft, FileText, Download, Calendar, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { useState } from 'react';
import { CourseItem } from '../types/index';

interface ItemDetailViewProps {
  item: CourseItem;
  courseName: string;
  onBack: () => void;
  onToggleComplete: () => void;
  onUpdateNote: (note: string) => void;
}

export function ItemDetailView({
  item,
  courseName,
  onBack,
  onToggleComplete,
  onUpdateNote,
}: ItemDetailViewProps) {
  const [note, setNote] = useState(item.note || '');

  const handleSaveNote = () => {
    onUpdateNote(note);
  };

  const getTypeLabel = () => {
    switch (item.type) {
      case 'assignment':
        return '과제';
      case 'quiz':
        return '퀴즈';
      case 'lecture':
        return '온라인 강의';
      case 'material':
        return '강의자료';
      default:
        return '';
    }
  };

  const getStatusColor = () => {
    if (item.type === 'lecture') {
      return item.watched ? '#4caf50' : '#ff6b6b';
    }
    return item.completed ? '#4caf50' : '#ff6b6b';
  };

  const getStatusText = () => {
    if (item.type === 'lecture') {
      return item.watched ? '시청완료' : '미시청';
    }
    return item.completed ? '제출완료' : '미제출';
  };

  const getDaysUntil = () => {
    if (!item.dueDate) return null;
    const today = new Date();
    const diff = Math.ceil((item.dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'D-day';
    if (diff < 0) return '미제출'; // 마감일이 지난 경우 미제출로 표시
    return `D-${diff}`;
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden" style={{ backgroundColor: 'var(--blue-lightest)' }}>
      {/* 헤더 */}
      <div className="p-6 border-b" style={{ backgroundColor: 'white', borderColor: 'rgba(26, 77, 143, 0.1)' }}>
        <Button
          variant="ghost"
          onClick={onBack}
          className="gap-2 mb-4"
          style={{ color: 'var(--navy-primary)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          뒤로 가기
        </Button>

        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span
                className="text-xs px-3 py-1 rounded-full"
                style={{
                  backgroundColor: 'var(--blue-light)',
                  color: 'var(--navy-primary)',
                }}
              >
                {getTypeLabel()}
              </span>
              <span
                className="text-xs px-3 py-1 rounded-full"
                style={{
                  backgroundColor: 'rgba(26, 77, 143, 0.1)',
                  color: 'var(--navy-primary)',
                }}
              >
                {item.week}주차
              </span>
              <span
                className="text-xs px-3 py-1 rounded-full"
                style={{
                  backgroundColor: getStatusColor(),
                  color: 'white',
                }}
              >
                {getStatusText()}
              </span>
            </div>
            <h1 className="text-2xl mb-2" style={{ color: 'var(--navy-primary)' }}>
              {item.title}
            </h1>
            <p style={{ color: 'rgba(26, 77, 143, 0.7)' }}>
              {courseName}
            </p>
          </div>
        </div>
      </div>

      {/* 본문 */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* 기본 정보 */}
          <div className="p-6 rounded-xl border" style={{ backgroundColor: 'white', borderColor: 'rgba(26, 77, 143, 0.1)' }}>
            <h2 className="mb-4" style={{ color: 'var(--navy-primary)' }}>기본 정보</h2>
            <div className="space-y-3">
              {item.dueDate && (
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5" style={{ color: 'var(--blue-medium)' }} />
                  <div className="flex-1">
                    <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.7)' }}>마감일</p>
                    <p style={{ color: 'var(--navy-primary)' }}>
                      {item.dueDate.toLocaleDateString('ko-KR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        weekday: 'short'
                      })}
                    </p>
                  </div>
                  <span
                    className="text-sm px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: 'var(--blue-lightest)',
                      color: 'var(--navy-primary)',
                    }}
                  >
                    {getDaysUntil()}
                  </span>
                </div>
              )}
              {item.type === 'lecture' && (
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5" style={{ color: 'var(--blue-medium)' }} />
                  <div className="flex-1">
                    <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.7)' }}>재생 시간</p>
                    <p style={{ color: 'var(--navy-primary)' }}>약 50분</p>
                  </div>
                </div>
              )}
              {item.type === 'quiz' && (
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5" style={{ color: 'var(--blue-medium)' }} />
                  <div className="flex-1">
                    <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.7)' }}>제한 시간</p>
                    <p style={{ color: 'var(--navy-primary)' }}>30분</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 설명 및 내용 */}
          <div className="p-6 rounded-xl border" style={{ backgroundColor: 'white', borderColor: 'rgba(26, 77, 143, 0.1)' }}>
            <h2 className="mb-4" style={{ color: 'var(--navy-primary)' }}>
              {item.type === 'lecture' ? '강의 내용' : item.type === 'material' ? '자료 내용' : '과제 설명'}
            </h2>
            <div className="prose max-w-none" style={{ color: 'rgba(26, 77, 143, 0.8)' }}>
              {item.description ? (
                <div className="whitespace-pre-wrap font-sans text-base leading-relaxed" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {item.description}
                </div>
              ) : (
                <p className="text-sm py-2" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                  설명이 없습니다.
                </p>
              )}
            </div>
          </div>

          {/* 첨부 자료 */}
          <div className="p-6 rounded-xl border" style={{ backgroundColor: 'white', borderColor: 'rgba(26, 77, 143, 0.1)' }}>
            <h2 className="mb-4" style={{ color: 'var(--navy-primary)' }}>첨부 자료</h2>
            <div className="space-y-2">
              {item.attachments && item.attachments.length > 0 ? (
                item.attachments.map((file, idx) => (
                  <a
                    key={idx}
                    href={file.url}
                    download={file.name}
                    className="w-full p-4 rounded-lg border flex items-center gap-3 transition-colors hover:shadow-md block no-underline"
                    style={{ backgroundColor: 'var(--blue-lightest)', borderColor: 'rgba(26, 77, 143, 0.1)' }}
                  >
                    <FileText className="w-5 h-5" style={{ color: 'var(--navy-primary)' }} />
                    <div className="flex-1 text-left">
                      <p style={{ color: 'var(--navy-primary)' }}>{file.name}</p>
                      {file.size && <p className="text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>{file.size}</p>}
                    </div>
                    <Download className="w-5 h-5" style={{ color: 'var(--blue-medium)' }} />
                  </a>
                ))
              ) : (
                <p className="text-sm py-2" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                  첨부 자료가 없습니다.
                </p>
              )}
            </div>
          </div>

          {/* 강의 동영상 목록 (강의인 경우) */}
          {item.type === 'lecture' && item.videos && item.videos.length > 0 && (
            <div className="p-6 rounded-xl border" style={{ backgroundColor: 'white', borderColor: 'rgba(26, 77, 143, 0.1)' }}>
              <h2 className="mb-4" style={{ color: 'var(--navy-primary)' }}>강의 동영상</h2>
              <div className="space-y-3">
                {item.videos.map((video, index) => (
                  <div
                    key={video.id}
                    className="p-4 rounded-lg border flex items-center gap-4 transition-colors hover:shadow-md"
                    style={{
                      backgroundColor: video.watched ? 'rgba(76, 175, 80, 0.05)' : 'white',
                      borderColor: video.watched ? '#4caf50' : 'rgba(26, 77, 143, 0.1)'
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{
                        backgroundColor: video.watched ? '#4caf50' : 'var(--blue-light)',
                        color: video.watched ? 'white' : 'var(--navy-primary)'
                      }}
                    >
                      {video.watched ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <Play className="w-5 h-5" />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--blue-lightest)', color: 'var(--navy-primary)' }}>
                          차시 {index + 1}
                        </span>
                        {video.watched && (
                          <span className="text-xs px-2 py-0.5 rounded" style={{ backgroundColor: '#4caf50', color: 'white' }}>
                            시청완료
                          </span>
                        )}
                      </div>
                      <p style={{ color: 'var(--navy-primary)' }}>{video.title}</p>
                      <div className="flex items-center gap-1 mt-1 text-sm" style={{ color: 'rgba(26, 77, 143, 0.6)' }}>
                        <Clock className="w-3 h-3" />
                        <span>{video.duration}</span>
                      </div>
                    </div>

                    {onToggleVideoWatched && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onToggleVideoWatched(video.id)}
                        style={{
                          borderColor: video.watched ? '#4caf50' : 'var(--navy-primary)',
                          color: video.watched ? '#4caf50' : 'var(--navy-primary)'
                        }}
                      >
                        {video.watched ? '미시청으로 변경' : '시청 완료'}
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 p-4 rounded-lg" style={{ backgroundColor: 'var(--blue-lightest)' }}>
                <div className="flex items-center justify-between mb-2">
                  <span style={{ color: 'var(--navy-primary)' }}>진행률</span>
                  <span style={{ color: 'var(--navy-primary)' }}>
                    {item.videos.filter(v => v.watched).length} / {item.videos.length} 차시
                  </span>
                </div>
                <div className="h-2 rounded-full" style={{ backgroundColor: 'rgba(26, 77, 143, 0.1)' }}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      backgroundColor: '#4caf50',
                      width: `${(item.videos.filter(v => v.watched).length / item.videos.length) * 100}%`
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* 메모 */}
          <div className="p-6 rounded-xl border" style={{ backgroundColor: 'white', borderColor: 'rgba(26, 77, 143, 0.1)' }}>
            <h2 className="mb-4" style={{ color: 'var(--navy-primary)' }}>내 메모</h2>
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="메모를 입력하세요..."
              className="min-h-[120px] mb-3"
              style={{ borderColor: 'rgba(26, 77, 143, 0.2)' }}
            />
            <Button
              onClick={handleSaveNote}
              style={{ backgroundColor: 'var(--navy-primary)', color: 'white' }}
            >
              메모 저장
            </Button>
          </div>
        </div>
      </div>

      {/* 하단 액션 바 */}
      <div className="p-4 border-t" style={{ backgroundColor: 'white', borderColor: 'rgba(26, 77, 143, 0.1)' }}>
        <div className="max-w-4xl mx-auto flex gap-3">
          <Button
            variant="outline"
            onClick={onBack}
            className="flex-1"
            style={{ borderColor: 'rgba(26, 77, 143, 0.3)', color: 'var(--navy-primary)' }}
          >
            목록으로
          </Button>
          <Button
            onClick={onToggleComplete}
            className="flex-1"
            style={{
              backgroundColor: item.completed || item.watched ? 'var(--blue-medium)' : 'var(--navy-primary)',
              color: 'white'
            }}
          >
            {item.type === 'lecture'
              ? (item.watched ? '미시청으로 변경' : '시청 완료로 변경')
              : (item.completed ? '미제출로 변경' : '제출 완료로 변경')
            }
          </Button>
        </div>
      </div>
    </div>
  );
}