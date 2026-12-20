import React, { useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  TrendingUp,
  Upload,
} from 'lucide-react';
import { auditData } from '../data/pagesData';
import styles from './PagesShared.module.css';

export const AuditPage = () => {
  const [classes, setClasses] = useState(auditData.classes);
  const [selectedClassId, setSelectedClassId] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(auditData.monthLabel);

  const selectedClass = classes.find((c) => c.id === selectedClassId) || null;

  const toggleTaskStatus = (classId, taskId) => {
    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id !== classId) return cls;
        const updatedTasks = cls.tasks.map((task) => {
          if (task.id !== taskId) return task;
          const nextStatus =
            task.status === 'Completed' ? 'Pending' : 'Completed';
          return {
            ...task,
            status: nextStatus,
            evidence:
              nextStatus === 'Completed'
                ? 'Verified • Dec 2026'
                : task.evidence,
          };
        });
        const doneCount = updatedTasks.filter(
          (t) => t.status === 'Completed'
        ).length;
        const nextPercent = Math.round((doneCount / updatedTasks.length) * 100);
        return { ...cls, tasks: updatedTasks, percent: nextPercent };
      })
    );
  };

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
            <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
              {selectedClass.name}
            </h1>
            <p className="text-xs text-[#6E6259] mb-0">
              {selectedMonth} • {selectedClass.department}
            </p>
          </div>
        </div>

        {/* Monthly Progress Card */}
        <div className={`p-4 ${styles.surfaceCard}`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-[#580917]">
              Monthly Progress
            </span>
            <span className="text-2xl font-bold text-[#580917]">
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
            return (
              <div key={task.id} className={`p-4 ${styles.surfaceCard}`}>
                <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="badge rounded-pill bg-[#580917] text-white text-[11px]">
                      {task.id}
                    </span>
                    <h3 className="text-sm font-bold text-[#4B0D18] mb-0">
                      {task.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleTaskStatus(selectedClass.id, task.id)}
                    className={`btn btn-sm rounded-pill px-3 py-1 text-xs inline-flex items-center gap-1 border-0 ${
                      isDone
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                    {task.status}
                  </button>
                </div>

                <p className="text-[11px] font-semibold text-[#7A6C5E] mb-1">
                  Responsible: {task.responsible}
                </p>
                <p className="text-xs text-[#5E5248] mb-2">{task.description}</p>

                {task.evidence ? (
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800 flex items-center justify-between">
                    <span>Evidence Uploaded • {task.evidence}</span>
                    <button
                      type="button"
                      onClick={() => toggleTaskStatus(selectedClass.id, task.id)}
                      className="btn btn-link p-0 text-xs text-emerald-800 font-semibold"
                    >
                      Toggle
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleTaskStatus(selectedClass.id, task.id)}
                    className="w-full rounded-xl border border-dashed border-[#D3C1A3] bg-[#FDF8EE] py-2 px-3 text-xs text-[#6E6259] hover:border-[#580917] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Upload Document or Mark Completed
                  </button>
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
          <p className="text-[11px] font-medium text-[#7B6B5C] mb-0">
            Audit & Inspection / Class Performance
          </p>
          <h1 className="font-serif text-2xl xl:text-3xl font-bold text-[#580917] mb-0">
            Audit & Inspection
          </h1>
          <p className="text-xs text-[#6E6259] mb-0">
            Monitor monthly activities, inspect tasks, and track completion.
          </p>
        </div>

        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          aria-label="Select inspection month"
          className="form-select form-select-sm w-auto rounded-xl border-[#E2D4BC] text-xs font-semibold text-[#580917]"
        >
          <option value="December 2026">December 2026</option>
          <option value="November 2026">November 2026</option>
          <option value="October 2026">October 2026</option>
        </select>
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
          <div className="w-12 h-12 rounded-full border-4 border-[#580917] flex items-center justify-center text-xs font-bold text-[#580917] shrink-0">
            {avgPercent}%
          </div>
          <div>
            <p className="text-xs text-[#7A6C5E] mb-0">Overall Task Completion</p>
            <p className="text-sm font-bold text-[#4B0D18] mb-0">
              {avgPercent}% of all tasks completed
            </p>
          </div>
        </div>

        <div className={`p-3.5 flex items-center gap-3 ${styles.surfaceCard}`}>
          <div className="w-10 h-10 rounded-xl bg-[#FDF6E5] text-[#580917] flex items-center justify-center shrink-0">
            <ClipboardCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#7A6C5E] mb-0">Tasks Breakdown</p>
            <p className="text-sm font-bold text-[#4B0D18] mb-0">
              6/9 Departments Tracked
            </p>
          </div>
        </div>

        <div className={`p-3.5 flex items-center gap-3 ${styles.surfaceCard}`}>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#7A6C5E] mb-0">Top Performing Department</p>
            <p className="text-sm font-bold text-[#580917] mb-0">
              Education Class (90%)
            </p>
          </div>
        </div>
      </div>

      {/* 6 Class Cards */}
      <div>
        <h3 className="text-sm font-bold text-[#580917] mb-2 inline-flex items-center gap-1.5">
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
                <h4 className="text-sm font-bold text-[#4B0D18] mb-0.5">
                  {cls.name}
                </h4>
                <p className="text-xs text-[#7A6C5E] mb-2.5">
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
              <div className="w-12 h-12 rounded-full border-[3px] border-[#580917] flex items-center justify-center text-xs font-bold text-[#580917] shrink-0">
                {cls.percent}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
