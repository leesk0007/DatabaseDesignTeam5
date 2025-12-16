// React 및 필요한 컴포넌트들 import
import { useState } from 'react';
import { IconNav } from './components/IconNav';
import { Sidebar } from './components/Sidebar';
import { MonthlyCalendarView } from './components/MonthlyCalendarView';
import { CalendarView } from './components/CalendarView';
import { AttendanceView } from './components/AttendanceView';
import { LoginPage } from './components/LoginPage';
import { CourseDetailView } from './components/CourseDetailView';
import { CourseListView } from './components/CourseListView';
import { ItemDetailView } from './components/ItemDetailView';
import { TeamProjectView } from './components/TeamProjectView';
import { CourseManagementView } from './components/CourseManagementView';
import { AssignmentView } from './components/AssignmentView';
import { QuizView } from './components/QuizView';
import { LectureView } from './components/LectureView';
import { MaterialView } from './components/MaterialView';
import { Task, TeamMember, TeamProject, AttendanceRecord, Subject, Course, CourseItem } from './types/index';
import { initialTasks, initialTeamProjects, initialSubjects, initialAttendanceRecords, initialCourses, initialCourseItems } from './data/dummyData';

// 메인 App 컴포넌트
export default function App() {
  // 로그인 상태 관리
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 선택된 날짜 상태 (기본값: 오늘 날짜)
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  // 현재 뷰 상태 관리 - personal, attendance, course, assignment, quiz 등
  const [currentView, setCurrentView] = useState<'personal' | 'attendance' | 'course' | 'courseList' | 'itemDetail' | 'teamProject' | 'courseManagement' | 'assignment' | 'quiz' | 'lecture' | 'material'>('personal');

  // 선택된 강의 ID 상태
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  // 선택된 아이템 ID 상태 (강의 자료 등)
  const [selectedItem, setSelectedItem] = useState<string | null>(null);


  // 태스크 목록 상태 (과제, 퀴즈, 개인일정 등)
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // 팀 프로젝트 목록 상태
  const [teamProjects, setTeamProjects] = useState<TeamProject[]>(initialTeamProjects);

  // 선택된 팀 프로젝트 ID 상태 (팀 프로젝트 뷰용)
  const [selectedTeamProjectId, setSelectedTeamProjectId] = useState<string | null>(initialTeamProjects.length > 0 ? initialTeamProjects[0].id : null);

  // 과목 목록 상태
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);

  // 출석 기록 목록 상태
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(initialAttendanceRecords);

  // 강의 목록 상태
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  // 강의 자료 목록 상태 (강의, 과제, 퀴즈, 자료 등)
  const [courseItems, setCourseItems] = useState<CourseItem[]>(initialCourseItems);

  // 태스크 완료 상태 토글 함수
  const toggleTask = (taskId: string) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  // 새로운 태스크 추가 함수
  const addTask = (newTask: Omit<Task, 'id'>) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(), // 현재 시간을 ID로 사용
    };
    setTasks([...tasks, task]);
  };

  // 태스크 노트(메모) 업데이트 함수
  const updateTaskNote = (taskId: string, note: string) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, note } : task
    ));
  };

  // 팀 프로젝트 추가 함수
  const addTeamProject = (name: string) => {
    const newProject: TeamProject = {
      id: Date.now().toString(),
      name,
      members: [], // 초기에는 멤버 없음
    };
    setTeamProjects([...teamProjects, newProject]);
  };

  // 팀 프로젝트에 멤버 추가 함수
  const addTeamMember = (teamId: string, userId: string, name: string) => {
    setTeamProjects(teamProjects.map(project => {
      if (project.id === teamId) {
        const newMember: TeamMember = {
          id: Date.now().toString(),
          userId,
          name,
        };
        return {
          ...project,
          members: [...project.members, newMember],
        };
      }
      return project;
    }));
  };

  // 팀 프로젝트에서 멤버 제거 함수
  const removeTeamMember = (teamId: string, memberId: string) => {
    setTeamProjects(teamProjects.map(project => {
      if (project.id === teamId) {
        return {
          ...project,
          members: project.members.filter(member => member.id !== memberId),
        };
      }
      return project;
    }));
  };

  // 팀 프로젝트 삭제 함수
  const removeTeamProject = (teamId: string) => {
    // 팀 프로젝트를 삭제하고, 관련된 태스크의 teamProjectId도 제거
    setTeamProjects(teamProjects.filter(project => project.id !== teamId));
    setTasks(tasks.map(task =>
      task.teamProjectId === teamId
        ? { ...task, teamProjectId: undefined }
        : task
    ));
  };

  // 출석 뷰로 전환하는 핸들러
  const handleAttendanceView = () => {
    setCurrentView('attendance');
  };

  // 출석 뷰에서 뒤로 가기 핸들러
  const handleBackFromAttendance = () => {
    setCurrentView('personal');
  };

  // 강의 선택 핸들러
  const handleSelectCourse = (courseId: string) => {
    setSelectedCourse(courseId);
    setCurrentView('course');
  };

  // 강의 상세 뷰에서 뒤로 가기 핸들러
  const handleBackFromCourse = () => {
    setCurrentView('personal');
    setSelectedCourse(null);
  };

  // 강의 목록 뷰로 전환하는 핸들러
  const handleCourseListView = () => {
    setCurrentView('courseList');
  };

  // 강의 목록 뷰에서 뒤로 가기 핸들러
  const handleBackFromCourseList = () => {
    setCurrentView('personal');
  };

  // 강의 자료 완료 상태 토글 함수 (과제, 퀴즈 등)
  const handleToggleCourseItem = (itemId: string) => {
    setCourseItems(courseItems.map(item =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    ));
  };

  // 강의 자료 추가 함수
  const handleAddCourseItem = (item: Omit<CourseItem, 'id'>) => {
    const newItem: CourseItem = {
      ...item,
      id: Date.now().toString(),
    };
    setCourseItems([...courseItems, newItem]);
  };

  // 강의 자료 노트 업데이트 함수
  const handleUpdateCourseItemNote = (itemId: string, note: string) => {
    setCourseItems(courseItems.map(item =>
      item.id === itemId ? { ...item, note } : item
    ));
  };

  // 강의 시청 여부 토글 함수
  const handleToggleWatched = (itemId: string) => {
    setCourseItems(courseItems.map(item =>
      item.id === itemId ? { ...item, watched: !item.watched } : item
    ));
  };

  // 비디오 시청 여부 토글 함수 (강의 내 비디오 목록이 있는 경우)
  const handleToggleVideoWatched = (itemId: string, videoId: string) => {
    setCourseItems(courseItems.map(item => {
      if (item.id === itemId && item.videos) {
        const updatedVideos = item.videos.map(video =>
          video.id === videoId ? { ...video, watched: !video.watched } : video
        );
        // 모든 비디오가 시청되었는지 확인
        const allWatched = updatedVideos.every(v => v.watched);
        return { ...item, videos: updatedVideos, watched: allWatched };
      }
      return item;
    }));
  };

  // 특정 날짜의 태스크들을 가져오는 함수
  const getTasksForDate = (date: Date) => {
    return tasks.filter(task => {
      if (!task.dueDate) return false;
      return (
        task.dueDate.getFullYear() === date.getFullYear() &&
        task.dueDate.getMonth() === date.getMonth() &&
        task.dueDate.getDate() === date.getDate()
      );
    });
  };

  // 강의 진행률 계산 함수 (시청한 강의 비율)
  const getCourseProgress = (courseId: string): number => {
    const items = courseItems.filter(i => i.courseId === courseId && i.type === 'lecture');
    if (items.length === 0) return 0;
    const watched = items.filter(i => i.watched).length;
    return Math.round((watched / items.length) * 100);
  };

  // 뷰 전환 핸들러 공통 함수 - IconNav에서 호출
  const handleViewChange = (view: string) => {
    console.log('handleViewChange called with:', view); // 디버깅용
    if (view === 'courseList') {
      handleCourseListView();
    } else if (view === 'attendance') {
      handleAttendanceView();
    } else {
      // 과제, 퀴즈, 강의, 강의자료 등 모든 뷰 전환 처리
      console.log('Setting currentView to:', view); // 디버깅용
      setCurrentView(view as any);
    }
  };

  // 로그인하지 않은 경우 로그인 페이지 표시
  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  // 출석 뷰 렌더링
  if (currentView === 'attendance') {
    return (
      <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'white' }}>
        <IconNav currentView={currentView} onViewChange={handleViewChange} />

        <AttendanceView
          courses={courses}
          courseItems={courseItems}
          onBack={() => setCurrentView('personal')}
          onNavigateToLecture={(courseId) => {
            handleSelectCourse(courseId); // 강의 선택 (필터링)
            setCurrentView('lecture'); // 온라인 강의 뷰로 이동
          }}
        />
      </div>
    );
  }

  // 강의 상세 뷰 렌더링
  if (currentView === 'course' && selectedCourse) {
    const course = courses.find(c => c.id === selectedCourse);
    if (!course) return null;

    return (
      <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'white' }}>
        <IconNav currentView={currentView} onViewChange={handleViewChange} />
        <CourseDetailView
          course={course}
          items={courseItems.filter(i => i.courseId === selectedCourse)}
          onBack={handleBackFromCourse}
          onToggleItem={handleToggleCourseItem}
          onAddItem={handleAddCourseItem}
          onUpdateNote={handleUpdateCourseItemNote}
          onToggleWatched={handleToggleWatched}
          onSelectItem={(itemId) => {
            setSelectedItem(itemId);
            setCurrentView('itemDetail');
          }}
        />
      </div>
    );
  }

  // 강의 목록 뷰 렌더링
  if (currentView === 'courseList') {
    return (
      <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'white' }}>
        <IconNav currentView={currentView} onViewChange={handleViewChange} />
        <CourseListView
          courses={courses}
          onSelectCourse={handleSelectCourse}
          onBack={handleBackFromCourseList}
          getCourseProgress={getCourseProgress}
        />
      </div>
    );
  }

  // 아이템 상세 뷰 렌더링 (강의 자료 상세 보기)
  if (currentView === 'itemDetail' && selectedItem) {
    const item = courseItems.find(i => i.id === selectedItem);
    if (!item) return null;

    const course = courses.find(c => c.id === item.courseId);
    if (!course) return null;

    // 아이템 타입에 따라 적절한 뷰로 돌아가기
    const getBackView = () => {
      if (item.type === 'lecture') return 'lecture';
      if (item.type === 'assignment') return 'assignment';
      if (item.type === 'quiz') return 'quiz';
      if (item.type === 'material') return 'material';
      return 'course';
    };

    return (
      <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'white' }}>
        <IconNav currentView={getBackView()} onViewChange={handleViewChange} />
        <ItemDetailView
          item={item}
          courseName={course.name}
          onBack={() => setCurrentView(getBackView())}
          onToggleComplete={() => {
            // 강의인 경우 시청 여부 토글, 그 외에는 완료 상태 토글
            if (item.type === 'lecture') {
              handleToggleWatched(item.id);
            } else {
              handleToggleCourseItem(item.id);
            }
          }}
          onUpdateNote={(note) => handleUpdateCourseItemNote(item.id, note)}
        />
      </div>
    );
  }

  // 팀 프로젝트 뷰 렌더링
  if (currentView === 'teamProject') {
    return (
      <div className="flex h-screen" style={{ backgroundColor: 'white' }}>
        <IconNav currentView={currentView} onViewChange={(view) => {
          if (view === 'courseList') {
            setCurrentView('courseManagement');
          } else {
            handleViewChange(view);
          }
        }} />

        {/* 사이드바 (팀 프로젝트 모드) */}
        <Sidebar
          tasks={tasks}
          toggleTask={toggleTask}
          addTask={addTask}
          updateTaskNote={updateTaskNote}
          teamProjects={teamProjects}
          courses={courses}
          courseItems={courseItems}
          onSelectCourse={handleSelectCourse}
          onSelectItem={(itemId) => {
            setSelectedItem(itemId);
            setCurrentView('itemDetail');
          }}
          selectedDate={selectedDate}
          isTeamProjectMode={true}
          onAddTeamProject={addTeamProject}
          onAddTeamMember={addTeamMember}

          onRemoveTeamMember={removeTeamMember}
          selectedTeamProjectId={selectedTeamProjectId}
          onSelectTeamProject={setSelectedTeamProjectId}
        />

        <TeamProjectView
          teamProjects={teamProjects}
          tasks={tasks}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onAddTeamProject={addTeamProject}
          onRemoveTeamProject={removeTeamProject}
          onAddTask={addTask}
          onAddTeamMember={addTeamMember}
          onRemoveTeamMember={removeTeamMember}

          toggleTask={toggleTask}
          selectedTeamProjectId={selectedTeamProjectId}
        />
      </div>
    );
  }

  // 강의 관리 뷰 렌더링
  if (currentView === 'courseManagement') {
    // 각 강의를 주차별로 그룹화하여 전달
    const enrichedCourses = courses.map(course => ({
      ...course,
      weeks: Array.from({ length: course.totalWeeks }, (_, i) => ({
        week: i + 1,
        items: courseItems.filter(item => item.courseId === course.id && item.week === i + 1)
      }))
    }));

    return (
      <div className="flex h-screen" style={{ backgroundColor: 'white' }}>
        <IconNav currentView={currentView} onViewChange={handleViewChange} />

        <CourseManagementView
          courses={enrichedCourses}
          onSelectCourse={handleSelectCourse}
        />
      </div>
    );
  }

  // 과제 뷰 렌더링
  if (currentView === 'assignment') {
    console.log('Rendering AssignmentView'); // 디버깅용
    return (
      <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'white' }}>
        <IconNav currentView={currentView} onViewChange={handleViewChange} />

        <AssignmentView
          courseItems={courseItems}
          courses={courses}
          onToggleComplete={handleToggleCourseItem}
          onSelectItem={(itemId) => {
            setSelectedItem(itemId);
            setCurrentView('itemDetail');
          }}
        />
      </div>
    );
  }

  // 퀴즈 뷰 렌더링
  if (currentView === 'quiz') {
    console.log('Rendering QuizView'); // 디버깅용
    return (
      <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'white' }}>
        <IconNav currentView={currentView} onViewChange={handleViewChange} />

        <QuizView
          courseItems={courseItems}
          courses={courses}
          onToggleComplete={handleToggleCourseItem}
          onSelectItem={(itemId) => {
            setSelectedItem(itemId);
            setCurrentView('itemDetail');
          }}
        />
      </div>
    );
  }

  // 온라인 강의 뷰 렌더링
  if (currentView === 'lecture') {
    return (
      <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'white' }}>
        <IconNav currentView={currentView} onViewChange={handleViewChange} />

        <LectureView
          courseItems={courseItems}
          courses={courses}
          onToggleComplete={handleToggleWatched}
          onSelectItem={(itemId) => {
            setSelectedItem(itemId);
            setCurrentView('itemDetail');
          }}
        />
      </div>
    );
  }

  // 강의자료 뷰 렌더링
  if (currentView === 'material') {
    return (
      <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'white' }}>
        <IconNav currentView={currentView} onViewChange={handleViewChange} />

        <MaterialView
          courseItems={courseItems}
          courses={courses}
          onSelectItem={(itemId) => {
            setSelectedItem(itemId);
            setCurrentView('itemDetail');
          }}
        />
      </div>
    );
  }

  // 날짜 클릭 핸들러 - 선택된 날짜 설정 (사이드바에 표시)
  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
  };

  // 메인 캘린더 뷰 렌더링 (기본 뷰)
  return (
    <div className="flex h-screen" style={{ backgroundColor: 'white' }}>
      {/* 왼쪽 아이콘 네비게이션 바 */}
      <IconNav currentView={currentView} onViewChange={handleViewChange} />

      {/* 사이드바 */}
      <Sidebar
        tasks={tasks}
        toggleTask={toggleTask}
        addTask={addTask}
        updateTaskNote={updateTaskNote}
        teamProjects={teamProjects}
        courses={courses}
        courseItems={courseItems}
        onSelectCourse={handleSelectCourse}
        onSelectItem={(itemId) => {
          setSelectedItem(itemId);
          setCurrentView('itemDetail');
        }}
        selectedDate={selectedDate}
      />

      {/* 메인 캘린더 영역 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <MonthlyCalendarView
          selectedDate={selectedDate}
          onSelectDate={handleDateClick}
          tasks={tasks}
          teamProjects={teamProjects}
          courses={courses}
        />
      </div>

    </div>
  );
}
