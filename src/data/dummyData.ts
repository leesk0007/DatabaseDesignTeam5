import { Task, TeamProject, Subject, AttendanceRecord, Course, CourseItem } from '../types/index';

const today = new Date();
const todayYear = today.getFullYear();

// 사용자 제공 데이터 기반으로 생성된 데이터

export const initialTeamProjects: TeamProject[] = [
    {
        id: '1',
        name: '기업연계 캡스톤 프로젝트',
        members: [
            { id: '1', userId: 'user1', name: '이성규' },
            { id: '2', userId: 'user2', name: '팀원1' },
            { id: '3', userId: 'user3', name: '팀원2' },
        ],
        color: '#FF6B6B', // Red-ish
    },
    {
        id: '2',
        name: '데이터베이스 설계 팀플',
        members: [
            { id: '1', userId: 'user1', name: '이성규' },
            { id: '4', userId: 'user4', name: '팀원3' },
        ],
        color: '#4ECDC4', // Teal-ish
    },
];

export const initialSubjects: Subject[] = [
    { id: '1', name: '생활속의 인공지능', totalWeeks: 15 },
    { id: '2', name: '미분 방정식의 이해', totalWeeks: 15 },
    { id: '3', name: '사고와 표현', totalWeeks: 15 },
    { id: '4', name: '기업연계 SW캡스톤디자인', totalWeeks: 15 },
    { id: '5', name: '데이터베이스 설계', totalWeeks: 15 },
];

export const initialCourses: Course[] = [
    { id: '1', name: '생활속의 인공지능', professor: '교수님', totalWeeks: 15, color: '#FF6B6B' }, // Red-ish
    { id: '2', name: '미분 방정식의 이해', professor: '교수님', totalWeeks: 15, color: '#4ECDC4' }, // Teal-ish
    { id: '3', name: '사고와 표현', professor: '교수님', totalWeeks: 15, color: '#FFE66D' }, // Yellow-ish
    { id: '4', name: '기업연계 SW캡스톤디자인', professor: '교수님', totalWeeks: 15, color: '#1A5354' }, // Dark Green/Blue
    { id: '5', name: '데이터베이스 설계', professor: '교수님', totalWeeks: 15, color: '#1a4d8f' }, // Navy
];

// 출석 기록 (임시 데이터 - 5주차까지 모두 출석한 것으로 가정)
export const initialAttendanceRecords: AttendanceRecord[] = [
    { id: '1', subjectId: '1', week: 1, attended: true, date: new Date(2025, 8, 14) },
    { id: '2', subjectId: '1', week: 2, attended: true, date: new Date(2025, 8, 14) },
    { id: '3', subjectId: '1', week: 3, attended: true, date: new Date(2025, 8, 21) },
    { id: '4', subjectId: '1', week: 4, attended: true, date: new Date(2025, 8, 28) },
    { id: '5', subjectId: '1', week: 5, attended: true, date: new Date(2025, 9, 7) }, // 10월 7일
];

export const initialCourseItems: CourseItem[] = [
    // [1] 생활속의 인공지능
    { id: 'ai-1-1', courseId: '1', week: 1, type: 'lecture', title: '인공지능이란? (1 of 3)', completed: true, watched: true, dueDate: new Date(2025, 8, 14) },
    { id: 'ai-1-2', courseId: '1', week: 1, type: 'lecture', title: '인공지능이란? (2 of 3)', completed: true, watched: true, dueDate: new Date(2025, 8, 14) },
    { id: 'ai-1-3', courseId: '1', week: 1, type: 'lecture', title: '인공지능이란? (3 of 3)', completed: true, watched: true, dueDate: new Date(2025, 8, 14) },
    { id: 'ai-1-q', courseId: '1', week: 1, type: 'quiz', title: 'Quiz for Week 1', completed: true, dueDate: new Date(2025, 8, 7) },
    { id: 'ai-1-m', courseId: '1', week: 1, type: 'material', title: '인공지능이란?', completed: false },

    { id: 'ai-2-1', courseId: '1', week: 2, type: 'lecture', title: 'ANN intro 1', completed: true, watched: true, dueDate: new Date(2025, 8, 14) },
    { id: 'ai-2-2', courseId: '1', week: 2, type: 'lecture', title: 'ANN intro 2', completed: true, watched: true, dueDate: new Date(2025, 8, 14) },
    { id: 'ai-2-3', courseId: '1', week: 2, type: 'lecture', title: 'ANN intro 3', completed: true, watched: true, dueDate: new Date(2025, 8, 14) },
    { id: 'ai-2-q', courseId: '1', week: 2, type: 'quiz', title: 'Quiz for Week 2', completed: true, dueDate: new Date(2025, 8, 14) },
    { id: 'ai-2-m', courseId: '1', week: 2, type: 'material', title: '인공신경망의 역사 및 원리', completed: false },

    { id: 'ai-3-1', courseId: '1', week: 3, type: 'lecture', title: 'ANN strucutre operation 1', completed: true, watched: true, dueDate: new Date(2025, 8, 21) },
    { id: 'ai-3-2', courseId: '1', week: 3, type: 'lecture', title: 'ANN strucutre operation 2', completed: true, watched: true, dueDate: new Date(2025, 8, 21) },
    { id: 'ai-3-3', courseId: '1', week: 3, type: 'lecture', title: 'ANN strucutre operation 3', completed: true, watched: true, dueDate: new Date(2025, 8, 21) },
    { id: 'ai-3-q', courseId: '1', week: 3, type: 'quiz', title: 'Quiz for Week 3', completed: true, dueDate: new Date(2025, 8, 21) },
    { id: 'ai-3-m', courseId: '1', week: 3, type: 'material', title: '인공신경망의 이해 - 구조와 학습', completed: false },

    { id: 'ai-4-1', courseId: '1', week: 4, type: 'lecture', title: 'NN playground 1', completed: true, watched: true, dueDate: new Date(2025, 8, 28) },
    { id: 'ai-4-2', courseId: '1', week: 4, type: 'lecture', title: 'NN playground 2', completed: true, watched: true, dueDate: new Date(2025, 8, 28) },
    { id: 'ai-4-3', courseId: '1', week: 4, type: 'lecture', title: 'NN playground 3', completed: true, watched: true, dueDate: new Date(2025, 8, 28) },
    { id: 'ai-4-q', courseId: '1', week: 4, type: 'quiz', title: 'Quiz for Week 4', completed: true, dueDate: new Date(2025, 8, 28) },
    { id: 'ai-4-m', courseId: '1', week: 4, type: 'material', title: 'Neural Network Playground', completed: false },
    { id: 'ai-4-a', courseId: '1', week: 4, type: 'assignment', title: 'Neural Network Playground', completed: true, dueDate: new Date(2025, 8, 28) },

    { id: 'ai-5-1', courseId: '1', week: 5, type: 'lecture', title: '인공신경망 실습 1', completed: true, watched: true, dueDate: new Date(2025, 9, 7) },
    { id: 'ai-5-2', courseId: '1', week: 5, type: 'lecture', title: '인공신경망 실습 2', completed: true, watched: true, dueDate: new Date(2025, 9, 7) },
    { id: 'ai-5-3', courseId: '1', week: 5, type: 'lecture', title: '인공신경망 실습 3', completed: true, watched: true, dueDate: new Date(2025, 9, 7) },
    { id: 'ai-5-q', courseId: '1', week: 5, type: 'quiz', title: 'Quiz for Week 5', completed: false, dueDate: new Date(2025, 9, 7) },
    { id: 'ai-5-m', courseId: '1', week: 5, type: 'material', title: '인공신경망 실습', completed: false },

    { id: 'ai-6-1', courseId: '1', week: 6, type: 'lecture', title: 'Teachable Machine', completed: true, watched: true, dueDate: new Date(2025, 9, 12) },
    { id: 'ai-6-q', courseId: '1', week: 6, type: 'quiz', title: 'Quiz for Week 6', completed: true, dueDate: new Date(2025, 9, 12) },
    { id: 'ai-6-m', courseId: '1', week: 6, type: 'material', title: 'Teachable Machine', completed: false },
    { id: 'ai-6-a', courseId: '1', week: 6, type: 'assignment', title: 'Teachable Machine 훈련시키기', completed: true, dueDate: new Date(2025, 9, 12) },

    { id: 'ai-7-1', courseId: '1', week: 7, type: 'lecture', title: 'GEN AI (1 of 3)', completed: true, watched: true, dueDate: new Date(2025, 9, 19) },
    { id: 'ai-7-2', courseId: '1', week: 7, type: 'lecture', title: 'GEN AI (2 of 3)', completed: true, watched: true, dueDate: new Date(2025, 9, 19) },
    { id: 'ai-7-3', courseId: '1', week: 7, type: 'lecture', title: 'GEN AI (3 of 3)', completed: true, watched: true, dueDate: new Date(2025, 9, 19) },
    { id: 'ai-7-q', courseId: '1', week: 7, type: 'quiz', title: 'Quiz for Week 7', completed: true, dueDate: new Date(2025, 9, 19) },
    { id: 'ai-7-m', courseId: '1', week: 7, type: 'material', title: 'GEN AI', completed: false },

    { id: 'ai-8-q', courseId: '1', week: 8, type: 'quiz', title: '중간시험', completed: true, dueDate: new Date(2025, 9, 24) },

    { id: 'ai-9-1', courseId: '1', week: 9, type: 'lecture', title: 'CNN', completed: true, watched: true, dueDate: new Date(2025, 10, 2) },
    { id: 'ai-9-q', courseId: '1', week: 9, type: 'quiz', title: 'Quiz for Week 9', completed: true, dueDate: new Date(2025, 10, 2) },
    { id: 'ai-9-m', courseId: '1', week: 9, type: 'material', title: '합성곱 신경망', completed: false },

    { id: 'ai-10-1', courseId: '1', week: 10, type: 'lecture', title: 'CNN 응용', completed: true, watched: true, dueDate: new Date(2025, 10, 9) },
    { id: 'ai-10-q', courseId: '1', week: 10, type: 'quiz', title: 'Quiz for Week 10', completed: true, dueDate: new Date(2025, 10, 9) },
    { id: 'ai-10-m', courseId: '1', week: 10, type: 'material', title: '합성곱 신경망 응용', completed: false },

    { id: 'ai-11-1', courseId: '1', week: 11, type: 'lecture', title: 'GAN', completed: true, watched: true, dueDate: new Date(2025, 10, 16) },
    { id: 'ai-11-q', courseId: '1', week: 11, type: 'quiz', title: 'Quiz for Week 11', completed: true, dueDate: new Date(2025, 10, 16) },
    { id: 'ai-11-m', courseId: '1', week: 11, type: 'material', title: '생성적 적대 신경망', completed: false },

    { id: 'ai-12-1', courseId: '1', week: 12, type: 'lecture', title: 'GAN 응용', completed: true, watched: true, dueDate: new Date(2025, 10, 23) },
    { id: 'ai-12-q', courseId: '1', week: 12, type: 'quiz', title: 'Quiz for Week 12', completed: true, dueDate: new Date(2025, 10, 23) },
    { id: 'ai-12-m', courseId: '1', week: 12, type: 'material', title: '생성적 적대 신경망 응용', completed: false },
    { id: 'ai-12-a', courseId: '1', week: 12, type: 'assignment', title: 'GAN 응용 프로그램 확인해보기', completed: true, dueDate: new Date(2025, 10, 23) },

    { id: 'ai-13-1', courseId: '1', week: 13, type: 'lecture', title: 'RNN', completed: true, watched: true, dueDate: new Date(2025, 10, 30) },
    { id: 'ai-13-q', courseId: '1', week: 13, type: 'quiz', title: 'Quiz for Week 12 (RNN)', completed: true, dueDate: new Date(2025, 10, 30) },
    { id: 'ai-13-m', courseId: '1', week: 13, type: 'material', title: '순환신경망', completed: false },

    { id: 'ai-14-1', courseId: '1', week: 14, type: 'lecture', title: 'Word Embedding', completed: true, watched: true, dueDate: new Date(2025, 11, 7) },
    { id: 'ai-14-q', courseId: '1', week: 14, type: 'quiz', title: 'Quiz for Week 13', completed: true, dueDate: new Date(2025, 11, 7) },
    { id: 'ai-14-m', courseId: '1', week: 14, type: 'material', title: 'Word Embedding', completed: false },
    { id: 'ai-14-a', courseId: '1', week: 14, type: 'assignment', title: 'RNN 응용 프로그램 확인해보기', completed: true, dueDate: new Date(2025, 11, 7) },

    { id: 'ai-15-q', courseId: '1', week: 15, type: 'quiz', title: '기말 시험', completed: true, dueDate: new Date(2025, 11, 12) },

    // [2] 미분 방정식의 이해
    { id: 'de-1-1', courseId: '2', week: 1, type: 'lecture', title: '1주차 강의', completed: true, watched: true, dueDate: new Date(2025, 8, 7) },
    { id: 'de-1-m', courseId: '2', week: 1, type: 'material', title: '적분 복습', completed: false },

    { id: 'de-2-1', courseId: '2', week: 2, type: 'lecture', title: '2주 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 8, 14) },
    { id: 'de-2-q', courseId: '2', week: 2, type: 'quiz', title: '2주차 퀴즈', completed: true, dueDate: new Date(2025, 10, 2) },
    { id: 'de-2-m', courseId: '2', week: 2, type: 'material', title: '2주차 강의록', completed: false },

    { id: 'de-3-1', courseId: '2', week: 3, type: 'lecture', title: '3주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 8, 23) },
    { id: 'de-3-q', courseId: '2', week: 3, type: 'quiz', title: '3주차 퀴즈', completed: true, dueDate: new Date(2025, 8, 23) },
    { id: 'de-3-m-1', courseId: '2', week: 3, type: 'material', title: '3주차 강의록', completed: false },
    { id: 'de-3-m-2', courseId: '2', week: 3, type: 'material', title: '완전미분방정식 보충 자료', completed: false },

    { id: 'de-4-1', courseId: '2', week: 4, type: 'lecture', title: '4주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 8, 28) },
    { id: 'de-4-q', courseId: '2', week: 4, type: 'quiz', title: '4주차 퀴즈', completed: true, dueDate: new Date(2025, 8, 28) },
    { id: 'de-4-m', courseId: '2', week: 4, type: 'material', title: '4주차 강의록', completed: false },

    { id: 'de-5-1', courseId: '2', week: 5, type: 'lecture', title: '5주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 9, 5) },
    { id: 'de-5-q', courseId: '2', week: 5, type: 'quiz', title: '5주차 퀴즈', completed: true, dueDate: new Date(2025, 9, 5) },
    { id: 'de-5-m', courseId: '2', week: 5, type: 'material', title: '5주차 강의록', completed: false },

    { id: 'de-6-1', courseId: '2', week: 6, type: 'lecture', title: '6주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 9, 12) },
    { id: 'de-6-q', courseId: '2', week: 6, type: 'quiz', title: '6주차 퀴즈', completed: true, dueDate: new Date(2025, 9, 12) },
    { id: 'de-6-m', courseId: '2', week: 6, type: 'material', title: '6주차 강의록', completed: false },

    { id: 'de-7-1', courseId: '2', week: 7, type: 'lecture', title: '7주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 9, 19) },
    { id: 'de-7-q', courseId: '2', week: 7, type: 'quiz', title: '7주차 퀴즈', completed: true, dueDate: new Date(2025, 9, 19) },
    { id: 'de-7-m-1', courseId: '2', week: 7, type: 'material', title: '7주차 강의록', completed: false },
    { id: 'de-7-m-2', courseId: '2', week: 7, type: 'material', title: '중간고사 예상 문제', completed: false },

    { id: 'de-8-1', courseId: '2', week: 8, type: 'lecture', title: '8주 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 9, 26) },

    { id: 'de-9-1', courseId: '2', week: 9, type: 'lecture', title: '9주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 10, 2) },
    { id: 'de-9-q', courseId: '2', week: 9, type: 'quiz', title: '9주차 퀴즈', completed: true, dueDate: new Date(2025, 10, 2) },
    { id: 'de-9-m', courseId: '2', week: 9, type: 'material', title: '9주차 강의록', completed: false },

    { id: 'de-10-1', courseId: '2', week: 10, type: 'lecture', title: '10주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 10, 9) },
    { id: 'de-10-q', courseId: '2', week: 10, type: 'quiz', title: '10주차 퀴즈', completed: true, dueDate: new Date(2025, 10, 9) },
    { id: 'de-10-m', courseId: '2', week: 10, type: 'material', title: '10주차 강의록', completed: false },

    { id: 'de-11-1', courseId: '2', week: 11, type: 'lecture', title: '11주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 10, 17) },
    { id: 'de-11-q', courseId: '2', week: 11, type: 'quiz', title: '11주차 퀴즈', completed: true, dueDate: new Date(2025, 10, 17) },
    { id: 'de-11-m', courseId: '2', week: 11, type: 'material', title: '11주차 강의록', completed: false },

    { id: 'de-12-1', courseId: '2', week: 12, type: 'lecture', title: '12주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 10, 30) },
    { id: 'de-12-q', courseId: '2', week: 12, type: 'quiz', title: '12주차 퀴즈', completed: true, dueDate: new Date(2025, 10, 30) },
    { id: 'de-12-m', courseId: '2', week: 12, type: 'material', title: '12주차 강의록', completed: false },

    { id: 'de-13-1', courseId: '2', week: 13, type: 'lecture', title: '13주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 10, 30) },
    { id: 'de-13-q', courseId: '2', week: 13, type: 'quiz', title: '13주차 퀴즈', completed: true, dueDate: new Date(2025, 10, 30) },
    { id: 'de-13-m', courseId: '2', week: 13, type: 'material', title: '13주차 강의록', completed: false },

    { id: 'de-14-1', courseId: '2', week: 14, type: 'lecture', title: '14주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 11, 7) },
    { id: 'de-14-q', courseId: '2', week: 14, type: 'quiz', title: '14주차 퀴즈', completed: true, dueDate: new Date(2025, 11, 7) },
    { id: 'de-14-m', courseId: '2', week: 14, type: 'material', title: '14주차 강의록', completed: false },

    { id: 'de-15-1', courseId: '2', week: 15, type: 'lecture', title: '15주차 온라인 강의', completed: true, watched: true, dueDate: new Date(2025, 11, 14) },


    // [3] 사고와 표현
    { id: 'th-1-m', courseId: '3', week: 1, type: 'material', title: '강의 안내 자료', completed: false },

    { id: 'th-2-m', courseId: '3', week: 2, type: 'material', title: '리포트 쓰기와 글쓰기 윤리 및 인용', completed: false },

    { id: 'th-3-m', courseId: '3', week: 3, type: 'material', title: '인과와 영향 패턴', completed: false },
    { id: 'th-3-1', courseId: '3', week: 3, type: 'lecture', title: 'FL_인과와 영향', completed: true, watched: true, dueDate: new Date(2025, 8, 21) },

    { id: 'th-4-m', courseId: '3', week: 4, type: 'material', title: '비교와 대조 패턴', completed: false },
    { id: 'th-4-1', courseId: '3', week: 4, type: 'lecture', title: 'FL_비교와 대조', completed: true, watched: true, dueDate: new Date(2025, 8, 28) },

    { id: 'th-5-m', courseId: '3', week: 5, type: 'material', title: '묘사와 서사 패턴', completed: false },
    { id: 'th-5-1', courseId: '3', week: 5, type: 'lecture', title: 'FL_묘사와 서사', completed: true, watched: true, dueDate: new Date(2025, 9, 5) },

    { id: 'th-6-m', courseId: '3', week: 6, type: 'material', title: '학술 글쓰기의 이해', completed: false },
    { id: 'th-6-1', courseId: '3', week: 6, type: 'lecture', title: '학술 글쓰기의 이해', completed: true, watched: true, dueDate: new Date(2025, 9, 12) },

    { id: 'th-7-m', courseId: '3', week: 7, type: 'material', title: '좋은 문장 쓰기', completed: false },
    { id: 'th-7-1', courseId: '3', week: 7, type: 'lecture', title: 'FL_좋은 문장 쓰기', completed: true, watched: true, dueDate: new Date(2025, 9, 19) },

    { id: 'th-8-a', courseId: '3', week: 8, type: 'assignment', title: '중간고사 대체 보고서', completed: true, dueDate: new Date(2025, 9, 27) },

    { id: 'th-9-m', courseId: '3', week: 9, type: 'material', title: '집단 화법 및 토론의 이해', completed: false },
    { id: 'th-9-1', courseId: '3', week: 9, type: 'lecture', title: 'FL_정의', completed: true, watched: true, dueDate: new Date(2025, 10, 2) },

    { id: 'th-10-m', courseId: '3', week: 10, type: 'material', title: '논증', completed: false },
    { id: 'th-10-1', courseId: '3', week: 10, type: 'lecture', title: 'FL_논증', completed: false, watched: false, dueDate: new Date(2025, 10, 9) },


    // [4] 기업연계 SW캡스톤디자인
    { id: 'cap-1-m', courseId: '4', week: 1, type: 'material', title: '오리엔테이션 강의자료', completed: false },

    { id: 'cap-2-a', courseId: '4', week: 2, type: 'assignment', title: '2주차보고서 제출', completed: false, dueDate: new Date(2025, 8, 19) },
    { id: 'cap-2-m', courseId: '4', week: 2, type: 'material', title: '피앰아이 기업소개 및 문제정의 특강자료', completed: false },

    { id: 'cap-3-a', courseId: '4', week: 3, type: 'assignment', title: '3주차보고서 제출', completed: true, dueDate: new Date(2025, 8, 19) },

    { id: 'cap-4-a-1', courseId: '4', week: 4, type: 'assignment', title: '프로젝트 수행계획서 제출', completed: false, dueDate: new Date(2025, 8, 26) },
    { id: 'cap-4-a-2', courseId: '4', week: 4, type: 'assignment', title: '4주차보고서 제출', completed: false, dueDate: new Date(2025, 8, 26) },
    { id: 'cap-4-a-3', courseId: '4', week: 4, type: 'assignment', title: '보안서약서 제출', completed: false, dueDate: new Date(2025, 8, 21) },

    { id: 'cap-5-a', courseId: '4', week: 5, type: 'assignment', title: '5주차보고서 제출', completed: true, dueDate: new Date(2025, 9, 5) },

    { id: 'cap-6-a', courseId: '4', week: 6, type: 'assignment', title: '6주차보고서 제출', completed: true, dueDate: new Date(2025, 9, 12) },

    { id: 'cap-7-a', courseId: '4', week: 7, type: 'assignment', title: '7주차보고서 제출', completed: true, dueDate: new Date(2025, 9, 19) },

    { id: 'cap-8-a', courseId: '4', week: 8, type: 'assignment', title: '8주차보고서 제출', completed: true, dueDate: new Date(2025, 9, 26) },

    { id: 'cap-9-a', courseId: '4', week: 9, type: 'assignment', title: '9주차보고서 제출', completed: true, dueDate: new Date(2025, 10, 2) },
    { id: 'cap-9-m', courseId: '4', week: 9, type: 'material', title: 'LangChain & RAG 활용 실습 코드', completed: false },

    { id: 'cap-10-a-1', courseId: '4', week: 10, type: 'assignment', title: '중간발표 자료 및 중간보고서 제출', completed: true, dueDate: new Date(2025, 9, 4) },
    { id: 'cap-10-a-2', courseId: '4', week: 10, type: 'assignment', title: '10주차보고서 제출', completed: true, dueDate: new Date(2025, 9, 7) },
    { id: 'cap-10-a-3', courseId: '4', week: 10, type: 'assignment', title: '중간발표 심사표', completed: true, dueDate: new Date(2025, 10, 5) },

    { id: 'cap-11-a-1', courseId: '4', week: 11, type: 'assignment', title: '11주차보고서 제출', completed: true, dueDate: new Date(2025, 10, 16) },
    { id: 'cap-11-a-2', courseId: '4', week: 11, type: 'assignment', title: 'SW 페스티벌 템플릿 제출', completed: true, dueDate: new Date(2025, 10, 13) },

    { id: 'cap-12-a', courseId: '4', week: 12, type: 'assignment', title: '12주차보고서 제출', completed: true, dueDate: new Date(2025, 10, 23) },

    { id: 'cap-13-a-1', courseId: '4', week: 13, type: 'assignment', title: '최종 시연 평가표 제출', completed: true, dueDate: new Date(2025, 10, 28) },
    { id: 'cap-13-a-2', courseId: '4', week: 13, type: 'assignment', title: '최종보고서 제출', completed: true, dueDate: new Date(2025, 10, 28) },

    // [5] 데이터베이스 설계
    { id: 'db-1-m-1', courseId: '5', week: 1, type: 'material', title: '강의계획서', completed: false },
    { id: 'db-1-m-2', courseId: '5', week: 1, type: 'material', title: '데이터베이스 설계 - 1', completed: false },
    { id: 'db-1-m-3', courseId: '5', week: 1, type: 'material', title: '데이터베이스 설계 - 2', completed: false },
    { id: 'db-1-1', courseId: '5', week: 1, type: 'lecture', title: '데이터베이스설계 강의 동영상 - 1', completed: false, watched: false, dueDate: new Date(2025, 8, 7) },
    { id: 'db-1-2', courseId: '5', week: 1, type: 'lecture', title: '데이터베이스설계 강의 동영상 - 2', completed: false, watched: false, dueDate: new Date(2025, 8, 7) },
    { id: 'db-1-3', courseId: '5', week: 1, type: 'lecture', title: '데이터베이스설계 강의 동영상 - 3', completed: false, watched: false, dueDate: new Date(2025, 8, 7) },
    { id: 'db-1-4', courseId: '5', week: 1, type: 'lecture', title: '데이터베이스설계 강의 동영상 - 4', completed: false, watched: false, dueDate: new Date(2025, 8, 7) },
    { id: 'db-1-5', courseId: '5', week: 1, type: 'lecture', title: '데이터베이스설계 강의 동영상 - 5', completed: false, watched: false, dueDate: new Date(2025, 8, 7) },
    { id: 'db-1-6', courseId: '5', week: 1, type: 'lecture', title: '데이터베이스설계 강의 동영상 - 6', completed: false, watched: false, dueDate: new Date(2025, 8, 7) },

    {
        id: 'db-2-m-1',
        courseId: '5',
        week: 2,
        type: 'material',
        title: '1장 강의노트',
        completed: false,
        attachments: [
            { name: '1장_db개요.pdf', url: '/data/lecture_note_ch1.pdf', size: '2.5 MB' }
        ]
    },
    {
        id: 'db-2-m-2',
        courseId: '5',
        week: 2,
        type: 'material',
        title: '2장 강의노트',
        completed: false,
        attachments: [
            { name: '2장_정보시스템구축_DB설계.pdf', url: '/data/lecture_note_ch2.pdf', size: '3.1 MB' }
        ]
    },
    { id: 'db-2-1', courseId: '5', week: 2, type: 'lecture', title: '1장 관계형 데이터베이스이 주요개념', completed: true, watched: true, dueDate: new Date(2025, 8, 14) },

    {
        id: 'db-3-a-1',
        courseId: '5',
        week: 3,
        type: 'assignment',
        title: '팀별 제안서 제출',
        dueDate: new Date('2025-09-29T00:00:00'),
        completed: true,
        description: `설명 : 팀별 제안서를 9월 29일 00시까지 여기에 제출바랍니다.\n\n제안서는 팀별로 대표자(반드시 팀장일 필요는 없음) 1인만 업로드하면 되며, 표지에 반드시 부여된 팀번호와 팀원 명단을 기입하기 바랍니다.\n\n파일 형식은 pdf로 제출바랍니다.\n\n제안서에 포함되야할 내용\n   - 설계주제 및 선정 동기\n   - 설계 및 개발 시스템의 주요 기능 및 내용\n   - 주요 설계 대상 데이터\n   - 팀원별 역할\n   - 개발 환경(개발언어, 프레임워크, DBMS, UI 환경 등)\n\n위의 내용은 목차가 아니며 2~3페이지 이상 정도로 자유롭게 기술하시기 바랍니다. 되도록 그림이나 표 등을 많이 활용하여 작성해주세요.\n\n개발내용에 대한 업무분석이 어느정도 이루어져 있으면 팀별 미팅에 도움이 되도록 구체적인 내용을 포함해주시기 바랍니다.\n\n*** 참고로 이전 강좌에서 제출된 제안서 샘플을 업로드하니 참고바랍니다. 이 샘플들은 비교적 잘 작성된 것을 선정한 것이 아니고, 예전 강좌에서 임의로 추출한 샘플들임을 알려드립니다.`,
        attachments: [
            { name: '제안서 예시-1.pdf', url: '/data/proposal_example_1.pdf', size: '1.2 MB' },
            { name: '제안서 예시-2.pdf', url: '/data/proposal_example_2.pdf', size: '1.5 MB' }
        ]
    },
    {
        id: 'db-3-a-2',
        courseId: '5',
        week: 3,
        type: 'assignment',
        title: 'ERD 실습 과제',
        dueDate: new Date('2025-09-26T00:00:00'),
        completed: true,
        description: `- 1학기 데이터베이스 강의에서 교재에 예시로 든 학사 데이터베이스에 대한 ERD(Peter Chen's notation)를 본 강의에서 소개한 방식의 ERD(crow's feet notation)로 작성하여 제출하라.
: 학사데이터베이스 ERD는 데이터베이스 개론 교재 6장의 ERD 그림을 의미함

- ERD 작성 도구(DB Designer 등)를 활용하여 작성하여 그 결과를 이미지 파일 등으로 생성하여 탑재하라.
- 팀별 과제가 아닌 개별 과제임
- 기한 : 9월 26일 00시`,
        attachments: [
            { name: '화면 캡처 2025-09-15 132011.jpg', url: '#', size: '350 KB' }
        ]
    },

    { id: 'db-3-m-1', courseId: '5', week: 3, type: 'material', title: '3장 강의노트', completed: false },
    { id: 'db-3-m-2', courseId: '5', week: 3, type: 'material', title: '(참고자료) 4장 모델링 도구(DB_designer)', completed: false },
    { id: 'db-3-m-3', courseId: '5', week: 3, type: 'material', title: '(참고자료) 4장 모델링 도구(ERWIN)', completed: false },
    { id: 'db-3-1', courseId: '5', week: 3, type: 'lecture', title: '3장 데이터 모델링의 주요개념', completed: false, watched: false, dueDate: new Date(2025, 8, 14) },

    { id: 'db-4-m', courseId: '5', week: 4, type: 'material', title: '5장 업무분석 강의노트', completed: false },
    { id: 'db-4-1', courseId: '5', week: 4, type: 'lecture', title: '5장 업무분석', completed: true, watched: true, dueDate: new Date(2025, 8, 28) },

    {
        id: 'db-5-a',
        courseId: '5',
        week: 5,
        type: 'assignment',
        title: '팀별 업무분석서 제출',
        dueDate: new Date('2025-10-17T00:00:00'),
        completed: true,
        description: `5주차 팀별 면담결과를 반영하여, 팀별로 업무분석서를 완성한 후 여기에 제출하기 바랍니다. 팀별 대표자가 1명만 업로드 하면 됩니다.

업무분석 결과물이 문서, 이미지 등 여러 포맷으로 구성되어 있으면 하나의 PDF 문서로 통합해서 제출하기시 바랍니다.

기한은 10월 17일 0시입니다.`
    },
    { id: 'db-6-m', courseId: '5', week: 6, type: 'material', title: '6장.엔터티 정의', completed: false },
    { id: 'db-6-1', courseId: '5', week: 6, type: 'lecture', title: '6장 엔티티의 정의', completed: true, watched: true, dueDate: new Date(2025, 9, 12) },

    { id: 'db-7-m', courseId: '5', week: 7, type: 'material', title: '7장.식별자정의', completed: false },
    { id: 'db-7-1', courseId: '5', week: 7, type: 'lecture', title: '7장 식별자, 관계, 속성의 정의', completed: true, watched: true, dueDate: new Date(2025, 9, 19) },

    {
        id: 'db-8-a',
        courseId: '5',
        week: 8,
        type: 'assignment',
        title: 'ERD 실습과제',
        dueDate: new Date('2025-11-04T00:00:00'), // 추정: 8주차
        completed: false, // 추정
        description: `8주차에 올린 실습문제 중에 2번과 3번의 요구사항에 대한 ERD를 데이터베이스 설계 도구 중 하나를 이용하여 작성하고, 그 결과를 PDF 파일로 편집하여 업로드하라.`
    },
    { id: 'db-8-m-1', courseId: '5', week: 8, type: 'material', title: '실습문제', completed: false },
    { id: 'db-8-m-2', courseId: '5', week: 8, type: 'material', title: '참고자료(공공데이터 표준용어사전)', completed: false },
    { id: 'db-8-m-3', courseId: '5', week: 8, type: 'material', title: '9장.도메인자료사전', completed: false },
    { id: 'db-8-m-4', courseId: '5', week: 8, type: 'material', title: '8장.정규화', completed: false },
    { id: 'db-8-1', courseId: '5', week: 8, type: 'lecture', title: '8장 정규화', completed: true, watched: true, dueDate: new Date(2025, 9, 26) },
    { id: 'db-8-2', courseId: '5', week: 8, type: 'lecture', title: '9장 도메인과 용어사전', completed: true, watched: true, dueDate: new Date(2025, 9, 26) },

    { id: 'db-9-m-1', courseId: '5', week: 9, type: 'material', title: '10장.모델의검토', completed: false },
    { id: 'db-9-1', courseId: '5', week: 9, type: 'lecture', title: '10장 모델의 검토', completed: true, watched: true, dueDate: new Date(2025, 10, 2) },
    { id: 'db-9-m-2', courseId: '5', week: 9, type: 'material', title: '실습문제', completed: false },

    {
        id: 'db-10-a',
        courseId: '5',
        week: 10,
        type: 'assignment',
        title: 'ERD 최종 완성본 제출',
        dueDate: new Date('2025-11-18T00:00:00'), // 추정: 10주차
        completed: false,
        description: `- 1학기 데이터베이스 강의에서 교재에 예시로 든 학사 데이터베이스에 대한 ERD(Peter Chen's notation)를 본 강의에서 소개한 방식의 ERD(crow's feet notation)로 작성하여 제출하라.

팀별 면담 결과를 토대로 ERD를 완성하여 팀별로 여기에 제출하세요.(대표 1인만)

pdf 또는 jpg 형태의 그림으로 구성된 ERD만 제출하고, 이 후 추가적인 변경이 있으면 기존 파일을 삭제하고 다시 제출하면 됩니다.`
    },
    { id: 'db-11-m', courseId: '5', week: 11, type: 'material', title: '11장 물리적설계 강의노트', completed: false },
    { id: 'db-11-1', courseId: '5', week: 11, type: 'lecture', title: '11장 물리적 DB설계', completed: true, watched: true, dueDate: new Date(2025, 10, 16) },

    {
        id: 'db-12-a',
        courseId: '5',
        week: 12,
        type: 'assignment',
        title: '테이블 정의서 제출',
        dueDate: new Date('2025-11-28T00:00:00'),
        completed: false,
        description: `완성된 테이블 정의서를  팀별로 여기에 제출하세요.(대표 1인만)

pdf 파일로 제출하시고, 이 후 변경이 있으면 기존 파일을 삭제하고 다시 제출하기 바랍니다.

제출기한 : 2025년 11월 28일 0시`
    },

    {
        id: 'db-14-a',
        courseId: '5',
        week: 14,
        type: 'assignment',
        title: '팀별 발표자료 업로드',
        dueDate: new Date('2025-12-12T00:00:00'),
        completed: false,
        description: `각 팀별로 발표자료를 파일로 업로드하시기 바랍니다.(팀별로 대표자만 업로드)
B반의 경우 14주차에 2차 발표를 한 후 2차발표자료만 업로드하면 됩니다.`
    },

    {
        id: 'db-15-a',
        courseId: '5',
        week: 15,
        type: 'assignment',
        title: '프로젝트 시연 동영상 제출',
        dueDate: new Date('2025-12-20T00:00:00'),
        completed: false,
        description: `- 각 조별로 완성된 프로젝트 완성 작품을 동영상(설명 나레이션 포함)을 3분 이내로 편집하여 동영상 파일을 업로드하시기 바랍니다.
- 대표 1인만 업로드하면 됩니다.
- ERD 등 발표자료는 별도로 동영상으로 편집하지 말고, 개발결과 실행하는 데모 영상만을 제작하면 됩니다.

- 기한은 12월 20일 00시입니다.
- 별도의 결과보고서는 작성하지 않고 시연 동영상파일만 업로드하면 됩니다.`
    },
];

export const initialTasks: Task[] = initialCourseItems
    .filter(item => item.type === 'assignment' || item.type === 'quiz' || item.type === 'lecture')
    .map((item): Task => {
        let category: Task['category'] = 'personal';
        if (item.type === 'assignment') category = 'assignment';
        if (item.type === 'quiz') category = 'quiz';
        if (item.type === 'lecture') category = 'lecture';

        return {
            id: item.id,
            title: item.title,
            completed: item.type === 'lecture' ? (item.watched || false) : (item.completed || false),
            category,
            dueDate: item.dueDate,
            courseId: item.courseId
        } satisfies Task;
    }).concat([
        // [추가] 팀 프로젝트 더미 데이터
        // 기업연계 캡스톤 프로젝트 (ID: 1)
        { id: 'tp-1-task-1', title: '중간발표 자료 취합', completed: true, category: 'personal', teamProjectId: '1', dueDate: new Date(2025, 10, 20) },
        { id: 'tp-1-task-2', title: 'API 명세서 작성', completed: true, category: 'personal', teamProjectId: '1', dueDate: new Date(2025, 11, 5) },

        // 데이터베이스 설계 팀플 (ID: 2)
        { id: 'tp-2-task-1', title: '프론트엔드 UI 설계 회의', completed: true, category: 'personal', teamProjectId: '2', dueDate: new Date(2025, 11, 10) },
        { id: 'tp-2-task-2', title: '백엔드 DB 스키마 설계', completed: false, category: 'personal', teamProjectId: '2', dueDate: new Date(2025, 11, 18) },
        { id: 'tp-2-task-3', title: '최종 보고서 초안 작성', completed: false, category: 'personal', teamProjectId: '2', dueDate: new Date(2025, 10, 15) },

        // [추가] 2025년 11월, 12월 개인 일정
        { id: 'p-nov-1', title: '병원 정기 검진', completed: false, category: 'personal', dueDate: new Date(2025, 10, 12) },
        { id: 'p-nov-2', title: '친구 생일 파티', completed: false, category: 'personal', dueDate: new Date(2025, 10, 22) },
        { id: 'p-dec-1', title: '가족 여행 계획', completed: false, category: 'personal', dueDate: new Date(2025, 11, 2) },
        { id: 'p-dec-2', title: '연말 모임', completed: false, category: 'personal', dueDate: new Date(2025, 11, 20) },
        { id: 'p-dec-3', title: '크리스마스 데이트', completed: false, category: 'personal', dueDate: new Date(2025, 11, 25) },
    ]);
