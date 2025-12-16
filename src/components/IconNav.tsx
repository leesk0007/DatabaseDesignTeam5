// 아이콘 import
import { 
  Calendar, 
  Users, 
  Clock,
  Settings,
  Bell,
  Video,
  FileText,
  ClipboardList,
  CheckCircle2
} from 'lucide-react';
import { Button } from './ui/button';

// IconNav 컴포넌트의 Props 인터페이스 정의
interface IconNavProps {
  currentView: string; // 현재 활성화된 뷰
  onViewChange: (view: string) => void; // 뷰 변경 핸들러
}

// 아이콘 네비게이션 바 컴포넌트 - 왼쪽 사이드에 위치한 메인 네비게이션
export function IconNav({ currentView, onViewChange }: IconNavProps) {
  // 네비게이션 아이템 목록 정의
  const navItems = [
    { icon: Calendar, label: '캘린더', view: 'personal', id: 'calendar' },
    { icon: Users, label: '팀프로젝트', view: 'teamProject', id: 'team' },
    { icon: Video, label: '온라인 강의', view: 'lecture', id: 'lecture' },
    { icon: FileText, label: '강의자료', view: 'material', id: 'material' },
    { icon: ClipboardList, label: '과제', view: 'assignment', id: 'assignment' },
    { icon: CheckCircle2, label: '퀴즈', view: 'quiz', id: 'quiz' },
    { icon: Clock, label: '출석', view: 'attendance', id: 'attendance' },
  ];

  return (
    <div 
      className="w-14 flex flex-col items-center py-4 gap-2 flex-shrink-0 h-screen overflow-hidden"
      style={{ 
        backgroundColor: 'var(--navy-primary)', // 네이비 블루 배경
        borderRight: '1px solid rgba(255, 255, 255, 0.1)' // 오른쪽 경계선
      }}
    >
      {/* 네비게이션 아이템들 렌더링 */}
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => {
            console.log('IconNav clicked:', item.label, 'view:', item.view); // 디버깅용 로그
            onViewChange(item.view); // 뷰 변경 핸들러 호출
          }}
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-all relative group"
          style={{
            // 현재 활성화된 뷰인 경우 배경색 변경
            backgroundColor: currentView === item.view 
              ? 'rgba(168, 200, 225, 0.3)' 
              : 'transparent',
          }}
          onMouseEnter={(e) => {
            // 호버 시 배경색 변경 (활성화된 뷰가 아닌 경우)
            if (currentView !== item.view) {
              e.currentTarget.style.backgroundColor = 'rgba(168, 200, 225, 0.15)';
            }
          }}
          onMouseLeave={(e) => {
            // 마우스가 벗어나면 배경색 초기화
            if (currentView !== item.view) {
              e.currentTarget.style.backgroundColor = 'transparent';
            }
          }}
        >
          {/* 아이콘 렌더링 */}
          <item.icon className="w-5 h-5 text-white" />
          
          {/* 툴팁 - 호버 시 표시되는 라벨 */}
          <div className="absolute left-full ml-2 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{ 
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              color: 'white'
            }}
          >
            {item.label}
          </div>
        </button>
      ))}

      {/* 하단 설정 버튼들 - 하단에 고정 */}
      <div className="mt-auto flex flex-col gap-2">
        {/* 알림 버튼 */}
        <button
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
          style={{ backgroundColor: 'transparent' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(168, 200, 225, 0.15)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <Bell className="w-5 h-5 text-white" />
        </button>
        {/* 설정 버튼 */}
        <button
          className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
          style={{ backgroundColor: 'transparent' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(168, 200, 225, 0.15)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <Settings className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}
