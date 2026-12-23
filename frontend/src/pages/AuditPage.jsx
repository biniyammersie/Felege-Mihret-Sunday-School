import React, { useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  TrendingUp,
} from 'lucide-react';
import { auditData } from '../data/pagesData';
import styles from './PagesShared.module.css';

export const AuditPage = ({ theme = 'light' }) => {
  const isDark = theme === 'dark';
  const [classes, setClasses] = useState(auditData.classes);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(null);

  const selectedClass = classes.find((c) => c.id === selectedClassId) || null;

  const setTaskStatus = (classId, taskId, status) => {
    setClasses((prev) => prev.map((cls) => {
      if (cls.id !== classId) return cls;
      const updatedTasks = cls.tasks.map((task) => task.id !== taskId ? task : {
        ...task,
        status,
        completedMonth: status === 'Completed' ? selectedMonth : null,
        completedDate: status === 'Completed' ? new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : null,
      });
      const doneCount = updatedTasks.filter((task) => task.status === 'Completed').length;
      return { ...cls, tasks: updatedTasks, percent: Math.round((doneCount / updatedTasks.length) * 100) };
    }));
  };

  const months = ["January 2026","February 2026","March 2026","April 2026","May 2026","June 2026","July 2026","August 2026","September 2026","October 2026","November 2026","December 2026"];

  if (selectedClass && !selectedMonth) {
    return (
      <div className="space-y-4">
        <div className={styles.pageHeader}>
          <div>
            <p className="text-[11px] font-medium text-[#7B6B5C] mb-0">Audit & Inspection / {selectedClass.name} / Monthly Reports</p>
            <h1 className={`font-serif text-2xl xl:text-3xl font-bold mb-0 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>Select a Month for {selectedClass.name}</h1>
            <p className={`text-xs mb-0 ${isDark ? 'text-[#D8C7B5]' : 'text-[#6E6259]'}`}>Choose a month to view {selectedClass.name} tasks and progress.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {months.map((month, index) => (
            <button key={month} type="button" onClick={() => setSelectedMonth(month)} className={`text-left p-4 ${styles.interactiveCard} hover:border-[#E5B53B] transition-colors`}>
              <span className="text-[11px] font-semibold text-[#8B7765]">{`MONTH ${String(index + 1).padStart(2, '0')}`}</span>
              <span className={`mt-1 block text-base font-bold ${isDark ? 'text-[#F6D57A]' : 'text-[#4B0D18]'}`}>{month}</span>
              <span className={`mt-3 inline-flex rounded-lg px-3 py-1 text-xs ${styles.goldBtn}`}>View month →</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (selectedClass) {
    const completedCount = selectedClass.tasks.filter(
      (t) => t.status === 'Completed'
    ).length;
    const remainingCount = selectedClass.tasks.length - completedCount;

    return (
      <div className="space-y-4">
        <div className={styles.pageHeader}>
          <div>
            <button
              type="button"
              onClick={() => setSelectedClassId(null)}
              className="btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A6248] mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Audit & Inspection / {selectedClass.name}
            </button>
            <h1 className={`font-serif text-2xl xl:text-3xl font-bold mb-0 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
              {selectedClass.name}
            </h1>
              <p className={`text-xs mb-0 ${isDark ? 'text-[#D8C7B5]' : 'text-[#6E6259]'}`}>
              {selectedMonth} • {selectedClass.department}
            </p>
          </div>
        </div>

        {/* Monthly Progress Card */}
        <div className={`p-4 ${styles.surfaceCard}`}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm font-bold ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
              Monthly Progress
            </span>
            <span className={`text-2xl font-bold ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
              {selectedClass.percent}%
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-[#EFE7D6] overflow-hidden mb-2">
            <div
              className="h-full bg-emerald-600 rounded-full transition-all"
              style={{ width: `${selectedClass.percent}%` }}
            />
          </div>
          <div className="flex gap-4 text-xs">
            <span className="text-emerald-700 font-semibold">
              {completedCount} Completed
            </span>
            <span className="text-amber-700 font-semibold">
              {remainingCount} Remaining
            </span>
          </div>
        </div>

        {/* Monthly Tasks List */}
        <div className="space-y-2.5">
          {selectedClass.tasks.map((task) => {
            const isDone = task.status === 'Completed';
            const taskStatuses = [
              { label: 'Not Started', color: 'amber' },
              { label: 'Partial Done', color: 'blue' },
              { label: 'Completed', color: 'emerald' },
            ];
            return (
              <div key={task.id} className={`p-4 ${styles.surfaceCard}`}>
                <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="badge rounded-pill bg-[#580917] text-white text-[11px]">
                      {task.id}
                    </span>
                    <h3 className={`text-sm font-bold mb-0 ${isDark ? 'text-[#F6D57A]' : 'text-[#4B0D18]'}`}>
                      {task.title}
                    </h3>
                  </div>


                </div>

                <div className="flex w-full flex-nowrap gap-1.5 mb-2" role="group" aria-label={`Status for ${task.title}`}>
                  {taskStatuses.map(({ label, color }) => {
                    const selected = task.status === label || (label === 'Not Started' && task.status === 'Pending');
                    const colors = {
                      amber: selected ? 'bg-amber-600 text-white' : 'bg-amber-50 text-amber-800 hover:bg-amber-100',
                      blue: selected ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-800 hover:bg-blue-100',
                      emerald: selected ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100',
                    };
                    return <button key={label} type="button" aria-pressed={selected} onClick={() => setTaskStatus(selectedClass.id, task.id, label)} className={`btn btn-sm flex-1 rounded-pill px-2 py-1.5 text-[10px] font-semibold border-0 whitespace-nowrap ${colors[color]}`}>{label}</button>;
                  })}
                </div>

                <p className={`text-[11px] font-semibold mb-1 ${isDark ? 'text-[#D8C7B5]' : 'text-[#7A6C5E]'}`}>
                  Responsible: {task.responsible}
                </p>
                <p className={`text-xs mb-2 ${isDark ? 'text-[#E5DACA]' : 'text-[#5E5248]'}`}>{task.description}</p>

                {isDone && (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800">
                    {task.evidence ? `Evidence Uploaded | ${task.evidence} | ` : ''}
                    Completed for {task.completedMonth || selectedMonth}
                    {task.completedDate ? ` | ${task.completedDate}` : ''}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const avgPercent = Math.round(
    classes.reduce((acc, c) => acc + c.percent, 0) / classes.length
  );

  return (
    <div className="space-y-4">
      <div className={styles.pageHeader}>
        <div>
          <button type="button" onClick={() => setSelectedMonth(null)} className="btn btn-link p-0 text-xs font-semibold text-[#7A6248] mb-1">← All months</button>
          <p className={`text-[11px] font-medium mb-0 ${isDark ? 'text-[#D8C7B5]' : 'text-[#7B6B5C]'}`}>
            Audit & Inspection / Class Performance
          </p>
          <h1 className={`font-serif text-2xl xl:text-3xl font-bold mb-0 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
            Audit & Inspection
          </h1>
          <p className={`text-xs mb-0 ${isDark ? 'text-[#D8C7B5]' : 'text-[#6E6259]'}`}>
            Monitor monthly activities, inspect tasks, and track completion.
          </p>
        </div>

      </div>

      {/* Banner */}
      <div className={`p-5 ${styles.maroonBanner}`}>
        <h2 className="font-serif text-2xl font-bold text-white mb-1">
          Audit & Inspection — Class Performance
        </h2>
        <p className="text-xs text-white/85 mb-2.5">
          Monitor monthly activities, inspect tasks and track completion across all Sunday School departments.
        </p>
        <span className="badge rounded-pill bg-[#E5B53B] text-[#3D050F] px-3 py-1 text-xs">
          {selectedMonth} • Monthly Overview
        </span>
      </div>

      {/* 3 KPI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className={`p-3.5 flex items-center gap-3 ${styles.surfaceCard}`}>
          <div className={`w-12 h-12 rounded-full border-4 flex items-center justify-center text-xs font-bold shrink-0 ${isDark ? 'border-[#F6D57A] text-[#F6D57A]' : 'border-[#580917] text-[#580917]'}`}>
            {avgPercent}%
          </div>
          <div>
            <p className={`text-xs mb-0 ${isDark ? 'text-[#D8C7B5]' : 'text-[#7A6C5E]'}`}>Overall Task Completion</p>
            <p className={`text-sm font-bold mb-0 ${isDark ? 'text-[#F6D57A]' : 'text-[#4B0D18]'}`}>
              {avgPercent}% of all tasks completed
            </p>
          </div>
        </div>

        <div className={`p-3.5 flex items-center gap-3 ${styles.surfaceCard}`}>
          <div className="w-10 h-10 rounded-xl bg-[#FDF6E5] text-[#580917] flex items-center justify-center shrink-0">
            <ClipboardCheck className="w-5 h-5" />
          </div>
          <div>
            <p className={`text-xs mb-0 ${isDark ? 'text-[#D8C7B5]' : 'text-[#7A6C5E]'}`}>Tasks Breakdown</p>
            <p className={`text-sm font-bold mb-0 ${isDark ? 'text-[#F6D57A]' : 'text-[#4B0D18]'}`}>
              6/9 Departments Tracked
            </p>
          </div>
        </div>

        <div className={`p-3.5 flex items-center gap-3 ${styles.surfaceCard}`}>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <p className={`text-xs mb-0 ${isDark ? 'text-[#D8C7B5]' : 'text-[#7A6C5E]'}`}>Top Performing Department</p>
            <p className={`text-sm font-bold mb-0 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
              Education Class (90%)
            </p>
          </div>
        </div>
      </div>

      {/* 6 Class Cards */}
      <div>
        <h3 className={`text-sm font-bold mb-2 inline-flex items-center gap-1.5 ${isDark ? 'text-[#F6D57A]' : 'text-[#580917]'}`}>
          <CalendarDays className="w-4 h-4" />
          Select a Class to Inspect
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {classes.map((cls, idx) => (
            <div
              key={cls.id}
              onClick={() => setSelectedClassId(cls.id)}
              className={`p-4 flex items-center justify-between gap-3 cursor-pointer ${
                idx === 0 ? styles.highlightedCard : styles.interactiveCard
              }`}
            >
              <div>
                <h4 className={`text-sm font-bold mb-0.5 ${isDark ? 'text-[#F6D57A]' : 'text-[#4B0D18]'}`}>
                  {cls.name}
                </h4>
                <p className={`text-xs mb-2.5 ${isDark ? 'text-[#D8C7B5]' : 'text-[#7A6C5E]'}`}>
                  {cls.totalTasks} tasks • {cls.percent}% completed
                </p>
                <span
                  className={`btn btn-sm rounded-lg px-3 py-1 text-xs ${
                    idx === 0 ? styles.goldBtn : styles.maroonOutlineBtn
                  }`}
                >
                  Inspect Tasks →
                </span>
              </div>
              <div className={`w-12 h-12 rounded-full border-[3px] flex items-center justify-center text-xs font-bold shrink-0 ${isDark ? 'border-[#F6D57A] text-[#F6D57A]' : 'border-[#580917] text-[#580917]'}`}>
                {cls.percent}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
