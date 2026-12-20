import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  GraduationCap,
  Lock,
  Mail,
  Play,
  Trophy,
} from 'lucide-react';
import churchHeroImg from '../assets/church-hero.webp';
import { coursesData } from '../data/pagesData';
import styles from './PagesShared.module.css';

export const CoursesPage = () => {
  const [level, setLevel] = useState('dashboard'); // 'dashboard' | 'grade2' | 'course'
  const [activeTab, setActiveTab] = useState('Lessons');
  const [completedLessons, setCompletedLessons] = useState(['l1', 'l2']);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2500);
  };

  const toggleLessonDone = (id) => {
    setCompletedLessons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (level === 'course') {
    const progressPct = Math.round((completedLessons.length / 4) * 100);
    return (
      <div className="space-y-4">
        <div className={styles.pageHeader}>
          <div>
            <button
              type="button"
              onClick={() => setLevel('grade2')}
              className="btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A6248] mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              My Courses / Grade 2 / Introduction to Holy Bible
            </button>
            <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
              Introduction to Holy Bible
            </h1>
            <p className="text-xs text-[#6E6259] mb-0 mt-0.5">
              Grade 2 • Teacher: Kidane Tesfaye • 8 Lessons • 1h 20m total
            </p>
          </div>
        </div>

        {toast && (
          <div className="alert alert-warning py-2 px-3 rounded-xl text-xs font-semibold mb-0">
            {toast}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Main Course Content */}
          <div className="lg:col-span-8 space-y-3.5">
            {/* Banner */}
            <div className={`relative overflow-hidden p-5 text-white ${styles.maroonBanner}`}>
              <div className="relative z-10">
                <span className="text-xs font-semibold text-[#E5B53B] uppercase tracking-wider">
                  Felege Mihret Curriculum
                </span>
                <h2 className="font-serif text-2xl font-bold text-white mt-1 mb-1">
                  Introduction to Holy Bible
                </h2>
                <p className="text-xs text-white/85 mb-0">
                  Grade 2 • Teacher: Kidane Tesfaye • 8 Lessons
                </p>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2">
              {['Lessons', 'Exercises', 'Questions', 'Exam', 'Resources & Handouts'].map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`btn btn-sm rounded-pill px-3 py-1.5 text-xs ${
                      activeTab === tab ? styles.pillTabActive : styles.pillTab
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>

            {/* Lessons / Tab Content */}
            {activeTab === 'Lessons' ? (
              <div className="space-y-2.5">
                {coursesData.bibleLessons.map((lesson) => {
                  const isDone = completedLessons.includes(lesson.id);
                  const isLocked = lesson.status === 'Locked';
                  return (
                    <div
                      key={lesson.id}
                      className={`p-3.5 flex flex-wrap items-center justify-between gap-3 ${styles.surfaceCard}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                            isDone
                              ? 'bg-emerald-600 text-white'
                              : isLocked
                                ? 'bg-[#EFE9DC] text-[#8E8278]'
                                : 'bg-[#7A1022] text-white'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-4.5 h-4.5" />
                          ) : isLocked ? (
                            <Lock className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#4B0D18] mb-0">
                            {lesson.title}
                          </p>
                          <p className="text-xs text-[#6E6259] mb-0 truncate">
                            {lesson.meta}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {!isLocked && (
                          <button
                            type="button"
                            onClick={() => {
                              toggleLessonDone(lesson.id);
                              showToast(`Opened ${lesson.title}`);
                            }}
                            className={`btn btn-sm rounded-xl px-3 py-1.5 text-xs ${
                              lesson.action === 'Watch Video'
                                ? styles.maroonBtn
                                : styles.maroonOutlineBtn
                            }`}
                          >
                            {lesson.action}
                          </button>
                        )}
                        <span
                          className={`badge rounded-pill px-2.5 py-1 text-[11px] ${
                            isDone
                              ? 'bg-emerald-100 text-emerald-800'
                              : isLocked
                                ? 'bg-stone-100 text-stone-600'
                                : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {isDone ? 'Completed' : lesson.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={`p-5 ${styles.surfaceCard}`}>
                <h3 className="font-serif text-lg font-bold text-[#580917] mb-1">
                  {activeTab}
                </h3>
                <p className="text-sm text-[#6E6259] mb-3">
                  Study materials and practice checks for Introduction to Holy Bible (Grade 2).
                </p>
                <button
                  type="button"
                  onClick={() => setQuizOpen(true)}
                  className={`btn btn-sm rounded-xl px-4 py-2 text-xs ${styles.goldBtn}`}
                >
                  Open Practice Check
                </button>
              </div>
            )}
          </div>

          {/* Right Course Tools Column */}
          <div className="lg:col-span-4 space-y-3">
            <div className={`p-4 ${styles.surfaceCard}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#580917]">
                  <Trophy className="w-4 h-4 text-[#E5B53B]" />
                  Your Progress
                </span>
                <span className="badge rounded-pill bg-[#FBF2DA] text-[#8C6108] text-[11px]">
                  In Progress
                </span>
              </div>
              <p className="text-sm font-bold text-[#4B0D18] mb-1.5">
                {progressPct}% Complete
              </p>
              <div className="w-full h-2.5 rounded-full bg-[#EFE7D6] overflow-hidden mb-3">
                <div
                  className="h-full bg-[#E5B53B] rounded-full transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[#FDF8EE] p-2 border border-[#ECE1CE]">
                  <p className="text-xs font-bold text-[#580917] mb-0">
                    {completedLessons.length} of 4
                  </p>
                  <p className="text-[10px] text-[#7A6C5E] mb-0">lessons read</p>
                </div>
                <div className="rounded-xl bg-[#FDF8EE] p-2 border border-[#ECE1CE]">
                  <p className="text-xs font-bold text-[#580917] mb-0">Quiz</p>
                  <p className="text-[10px] text-emerald-700 mb-0">Ready</p>
                </div>
                <div className="rounded-xl bg-[#FDF8EE] p-2 border border-[#ECE1CE]">
                  <p className="text-xs font-bold text-[#580917] mb-0">Exam</p>
                  <p className="text-[10px] text-[#7A6C5E] mb-0">Locked</p>
                </div>
              </div>
            </div>

            <div className={`p-4 space-y-2.5 ${styles.surfaceCard}`}>
              <h4 className="text-sm font-bold text-[#580917] mb-1">
                Assessment & Actions
              </h4>
              <button
                type="button"
                onClick={() => setQuizOpen(true)}
                className={`btn w-100 rounded-xl py-2 text-sm ${styles.goldBtn}`}
              >
                Take Quiz →
              </button>
              <button
                type="button"
                onClick={() =>
                  showToast('Syllabus PDF downloaded: Grade2_Holy_Bible.pdf')
                }
                className={`btn w-100 rounded-xl py-2 text-xs inline-flex items-center justify-center gap-1.5 ${styles.maroonOutlineBtn}`}
              >
                <Download className="w-3.5 h-3.5" />
                Download Syllabus & Materials
              </button>
            </div>

            <div className={`p-4 ${styles.surfaceCard}`}>
              <h4 className="text-sm font-bold text-[#580917] mb-2">
                Course Teacher
              </h4>
              <p className="text-xs font-bold text-[#4B0D18] mb-0">
                Teacher · Kidane Tesfaye
              </p>
              <p className="text-[11px] text-[#7A6C5E] mb-3">
                Office Hours: Sunday 10:30 AM
              </p>
              <button
                type="button"
                onClick={() =>
                  showToast('Question sent to Teacher Kidane Tesfaye.')
                }
                className={`btn w-100 rounded-xl py-2 text-xs inline-flex items-center justify-center gap-1.5 ${styles.maroonOutlineBtn}`}
              >
                <Mail className="w-3.5 h-3.5" />
                Ask a Question
              </button>
            </div>
          </div>
        </div>

        {/* Mini Quiz Modal */}
        {quizOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <div className="w-full max-w-md rounded-3xl bg-[#FFFDF8] border border-[#E5D7BF] p-5 shadow-2xl">
              <h3 className="font-serif text-xl font-bold text-[#580917] mb-2">
                Quick Lesson Quiz
              </h3>
              <p className="text-sm text-[#5E5248] mb-3">
                How many books are in the Ethiopian Orthodox Tewahedo Biblical canon?
              </p>
              <div className="space-y-2 mb-4">
                {['66 Books', '73 Books', '81 Books'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setQuizAnswer(opt)}
                    className={`w-full text-left rounded-xl p-2.5 text-sm border cursor-pointer ${
                      quizAnswer === opt
                        ? 'bg-[#FBF2DA] border-[#E5B53B] font-bold text-[#580917]'
                        : 'bg-white border-[#E5DCCD] text-[#4B0D18]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {quizAnswer && (
                <p className="text-xs font-semibold mb-3 text-emerald-700">
                  {quizAnswer === '81 Books'
                    ? 'Correct! The Ethiopian Orthodox Tewahedo canon comprises 81 books.'
                    : 'Hint: Try 81 Books (46 Old Testament + 35 New Testament).'}
                </p>
              )}
              <button
                type="button"
                onClick={() => setQuizOpen(false)}
                className={`btn w-100 rounded-xl py-2 text-sm ${styles.goldBtn}`}
              >
                Close Quiz
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (level === 'grade2') {
    return (
      <div className="space-y-4">
        <div>
          <button
            type="button"
            onClick={() => setLevel('dashboard')}
            className="btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A6248] mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            My Courses / Grade 2
          </button>
          <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
            Grade 2 Courses
          </h1>
          <p className="text-xs text-[#6E6259] mb-0">
            Choose a course to start learning
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 space-y-3">
            {/* Scripture Banner */}
            <div className={`p-5 ${styles.goldScriptureBanner}`}>
              <p className="font-serif italic text-xl font-bold mb-1">
                &ldquo;Study the Scriptures, and grow in faith.&rdquo;
              </p>
              <p className="text-xs font-semibold mb-3">— 2 Timothy 3:15</p>
              <span className="inline-block rounded-lg bg-white/55 px-3 py-1 text-xs font-semibold text-[#4B0D18]">
                Grade 2 • 5 Courses Available • 1 Required for Next Grade
              </span>
            </div>

            {/* Course List */}
            <div className="space-y-2.5">
              {coursesData.grade2Courses.map((course) => (
                <div
                  key={course.id}
                  onClick={() => setLevel('course')}
                  className={`p-3.5 flex flex-wrap items-center justify-between gap-3 cursor-pointer ${styles.interactiveCard}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#580917]/10 text-[#580917] flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#4B0D18] mb-0">
                        {course.title}
                      </p>
                      <p className="text-xs text-[#6E6259] mb-0">
                        {course.lessonsCount} Lessons • {course.duration} • By:{' '}
                        {course.teacher}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`badge rounded-pill px-2.5 py-1 text-[11px] ${
                        course.status === 'Passed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : course.status === 'In Progress'
                            ? 'bg-sky-100 text-sky-800'
                            : 'bg-stone-100 text-stone-600'
                      }`}
                    >
                      {course.status} • {course.percent}%
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLevel('course');
                      }}
                      className={`btn btn-sm rounded-xl px-3 py-1.5 text-xs ${styles.maroonOutlineBtn}`}
                    >
                      {course.actionLabel}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <div className={`p-4 ${styles.surfaceCard}`}>
              <h3 className="text-sm font-bold text-[#580917] mb-2 inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#E5B53B]" />
                Grade 2 Progress & Promotion
              </h3>
              <div className="w-full h-2.5 rounded-full bg-[#EFE7D6] overflow-hidden mb-1.5">
                <div className="h-full bg-[#E5B53B] rounded-full w-[55%]" />
              </div>
              <p className="text-xs text-[#6E6259] mb-3">2 of 5 Courses Passed (55%)</p>
              <ul className="list-unstyled space-y-2 text-xs mb-0">
                <li className="flex justify-between">
                  <span>Lesson Attendance</span>
                  <strong className="text-emerald-700">90% (Passed)</strong>
                </li>
                <li className="flex justify-between">
                  <span>Holy Bible Course</span>
                  <strong className="text-emerald-700">Passed</strong>
                </li>
                <li className="flex justify-between">
                  <span>Church History</span>
                  <strong className="text-[#580917]">In Progress</strong>
                </li>
                <li className="flex justify-between">
                  <span>Final Grade Exam</span>
                  <span className="text-[#8E8278]">Locked</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[11px] font-medium text-[#7B6B5C] mb-0">
          ትምህርቶች · My Courses
        </p>
        <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
          My Courses
        </h1>
        <p className="text-xs text-[#6E6259] mb-0">Learn. Grow. Serve God.</p>
      </div>

      {/* Hero Dashboard Banner */}
      <div className={`relative overflow-hidden p-5 text-white ${styles.maroonBanner}`}>
        <img
          src={churchHeroImg}
          alt="Felege Mihret"
          className="position-absolute top-0 end-0 h-100 w-50 object-cover opacity-35 d-none d-md-block"
        />
        <div className="relative z-10 max-w-xl">
          <p className="text-[11px] font-bold tracking-widest text-[#E5B53B] uppercase mb-1">
            FELEGE MIHRET SUNDAY SCHOOL • ST. MICHAEL, WOLDIYA
          </p>
          <h2 className="font-serif text-2xl font-bold text-white mb-1">
            My Courses & Learning Dashboard
          </h2>
          <p className="text-xs text-white/85 mb-3">
            Select a grade, study your lessons, complete exercises, and track your academic promotion.
          </p>
          <div className="inline-flex flex-wrap gap-2 rounded-xl bg-black/30 border border-white/15 px-3 py-1.5 text-xs">
            <span>
              Current Level: <strong>{coursesData.summary.currentLevel}</strong>
            </span>
            <span>•</span>
            <span>
              Total Courses: <strong>{coursesData.summary.totalCourses}</strong>
            </span>
            <span>•</span>
            <span>
              Overall: <strong>{coursesData.summary.overallCompletion}%</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 space-y-4">
          {/* Current Grade Progression Bar */}
          <div className={`p-4 flex flex-wrap items-center justify-between gap-3 ${styles.surfaceCard}`}>
            <div className="flex-1 min-w-[220px]">
              <p className="text-[11px] font-bold uppercase text-[#8A7B6D] mb-1">
                CURRENT GRADE: GRADE 1 & 2 PROGRESSION
              </p>
              <p className="text-base font-bold text-[#4B0D18] mb-1.5">
                Grade 1 • 5 Courses • 82% Complete
              </p>
              <div className="w-full h-2.5 rounded-full bg-[#EFE7D6] overflow-hidden mb-1">
                <div className="h-full bg-[#E5B53B] rounded-full w-[82%]" />
              </div>
              <p className="text-[11px] text-[#7A6C5E] mb-0">
                Promotion Rule: Complete all courses to unlock next grade
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLevel('grade2')}
              className={`btn rounded-xl px-4 py-2 text-sm inline-flex items-center gap-1.5 ${styles.goldBtn}`}
            >
              View Details
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Previous & Current Grades */}
          <div>
            <h3 className="text-sm font-bold text-[#580917] mb-2">
              Previous & Current Grades
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {coursesData.grades
                .filter((g) => !g.locked)
                .map((grade) => (
                  <div key={grade.id} className={`p-3.5 ${styles.interactiveCard}`}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span className="text-sm font-bold text-[#4B0D18]">
                        {grade.name}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-sky-700 mb-1">
                      {grade.status} • {grade.percent}%
                    </p>
                    <p className="text-[11px] text-[#7A6C5E] mb-2.5">
                      {grade.coursesLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => setLevel('grade2')}
                      className={`btn btn-sm rounded-lg px-3 py-1 text-xs ${styles.maroonOutlineBtn}`}
                    >
                      {grade.actionLabel}
                    </button>
                  </div>
                ))}
            </div>
          </div>

          {/* Locked Grades */}
          <div>
            <h3 className="text-sm font-bold text-[#580917] mb-2">
              Locked Grades
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {coursesData.grades
                .filter((g) => g.locked)
                .map((grade) => (
                  <div
                    key={grade.id}
                    className={`p-3.5 flex items-center gap-3 opacity-80 ${styles.surfaceCard}`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#EFE9DC] text-[#7A6C5E] flex items-center justify-center">
                      <Lock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#4B0D18] mb-0">
                        {grade.name}
                      </p>
                      <p className="text-xs text-[#7A6C5E] mb-0">
                        {grade.coursesLabel}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Right Academic Standing */}
        <div className="lg:col-span-4">
          <div className={`p-4 space-y-3 ${styles.surfaceCard}`}>
            <h3 className="text-sm font-bold text-[#580917] inline-flex items-center gap-2 mb-0">
              <GraduationCap className="w-4 h-4 text-[#580917]" />
              Academic Standing
            </h3>
            <div className="flex justify-between text-xs border-b border-[#EFE6D5] pb-2">
              <span>Passed</span>
              <strong className="text-[#4B0D18]">{coursesData.summary.passed}</strong>
            </div>
            <div className="flex justify-between text-xs border-b border-[#EFE6D5] pb-2">
              <span>Enrolled</span>
              <strong className="text-[#4B0D18]">{coursesData.summary.enrolled}</strong>
            </div>
            <div>
              <p className="text-xs text-[#6E6259] mb-0">Average Score</p>
              <p className="text-2xl font-bold text-[#580917] mb-0">
                {coursesData.summary.averageScore}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#6E6259] mb-0">Automatic Promotion</p>
              <p className="text-xs font-bold text-[#4B0D18] mb-0">
                {coursesData.summary.promotionNote}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLevel('grade2')}
              className={`btn w-100 rounded-xl py-2 text-xs inline-flex items-center justify-center gap-1.5 ${styles.maroonBtn}`}
            >
              <FileText className="w-3.5 h-3.5" />
              Open Grade 2 Curriculum
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
