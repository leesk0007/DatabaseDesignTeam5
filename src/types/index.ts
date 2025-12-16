export interface Task {
    id: string; // 고유 ID
    title: string; // 태스크 제목
    completed: boolean; // 완료 여부
    dueDate?: Date; // 마감일 (선택적)
    category: 'assignment' | 'quiz' | 'personal' | 'deadline' | 'lecture'; // 태스크 카테고리
    teamProjectId?: string; // 팀 프로젝트 ID (팀 프로젝트에 속한 경우)
    courseId?: string; // 강의 ID (강의 관련 과제/시험인 경우)
    note?: string; // 메모/노트
}

export interface TeamMember {
    id: string; // 멤버 고유 ID
    userId: string; // 사용자 ID
    name: string; // 멤버 이름
}

export interface TeamProject {
    id: string; // 프로젝트 고유 ID
    name: string; // 프로젝트 이름
    members: TeamMember[]; // 프로젝트 멤버 목록
    color: string; // 프로젝트 색상
}

export interface AttendanceRecord {
    id: string; // 기록 고유 ID
    subjectId: string; // 과목 ID
    week: number; // 주차
    attended: boolean; // 출석 여부
    date?: Date; // 출석 날짜
}

export interface Subject {
    id: string; // 과목 고유 ID
    name: string; // 과목 이름
    totalWeeks: number; // 총 주차 수
}

export interface Course {
    id: string;
    name: string;
    professor: string;
    totalWeeks: number;
    color: string;
}

export interface CourseItem {
    id: string;
    courseId: string;
    week: number;
    type: 'lecture' | 'assignment' | 'quiz' | 'material';
    title: string;
    dueDate?: Date;
    completed?: boolean;
    watched?: boolean;
    note?: string;
    description?: string; // Added for static assignment description
    videos?: { id: string; watched: boolean }[]; // Added specifically for handling video watched status
    attachments?: { name: string; url: string; size?: string }[]; // Added for generic attachments
}
