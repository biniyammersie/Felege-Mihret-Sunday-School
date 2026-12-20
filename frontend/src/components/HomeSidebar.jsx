import React from 'react';
import {
  Award,
  Bell,
  BookOpen,
  CalendarDays,
  Church,
  ClipboardCheck,
  HandHeart,
  History,
  Home,
  Image as ImageIcon,
  LogOut,
  Music,
  PanelLeftClose,
  PanelLeftOpen,
  User,
  Users,
  X,
} from 'lucide-react';
import { EthiopianCrossIcon } from './EthiopianCrossIcon';
import felegeSealImg from '../assets/felege-seal.webp';
import styles from './HomeSidebar.module.css';

const navIconMap = {
  home: Home,
  courses: BookOpen,
  mezmur: Music,
  events: CalendarDays,
  gallery: ImageIcon,
  volunteer: HandHeart,
  audit: ClipboardCheck,
  'church-history': Church,
  'school-history': History,
  flock: Users,
  profile: User,
};

export const HomeSidebar = ({
  t,
  session,
  activeSection,
  unreadCount,
  onSelectSection,
  onOpenNotifications,
  onSignOut,
  drawerOpen = false,
  onCloseDrawer,
  collapsed = false,
  onToggleCollapse,
  theme = 'light',
}) => {
  const isGuest = session?.mode === 'guest';
  const displayName = isGuest ? t.guestName : session?.name || t.studentName;
  const studentId = session?.userId || 'FM-0248';
  const isDark = theme === 'dark';

  const renderSidebarBody = (isDrawer) => {
    const isMini = !isDrawer && collapsed;

    return (
      <aside
        className={`h-full shrink-0 flex flex-col justify-between py-4 select-none ${
          isMini ? 'px-2.5' : 'px-4'
        } ${styles.sidebar} ${isDark ? styles.sidebarDark : ''} ${
          isMini ? styles.sidebarCollapsed : styles.sidebarExpanded
        }`}
      >
        <div className="min-h-0 flex flex-col">
          {/* Top Brand & Sidebar Toggle Row */}
          <div
            className={`flex items-center gap-2 mb-3.5 shrink-0 ${
              isMini ? 'flex-col justify-center' : 'justify-between px-1'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <EthiopianCrossIcon className="w-7 h-7 shrink-0" />
              {!isMini && (
                <div className="min-w-0">
                  <p className="font-serif text-[17px] font-bold text-white leading-tight mb-0 truncate">
                    {t.brandTitle}
                  </p>
                  <p className="text-[11px] text-[#E5B53B] leading-tight mb-0 truncate">
                    {t.brandSubtitle}
                  </p>
                </div>
              )}
            </div>

            {isDrawer ? (
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close navigation drawer"
                className="lg:hidden btn btn-sm p-1 text-white/75 hover:text-white border-0"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            ) : (
              onToggleCollapse && (
                <button
                  type="button"
                  onClick={onToggleCollapse}
                  aria-label={isMini ? 'Expand sidebar' : 'Collapse sidebar'}
                  title={isMini ? 'Expand sidebar' : 'Collapse sidebar'}
                  className={`p-1.5 cursor-pointer shrink-0 flex items-center justify-center ${styles.collapseBtn}`}
                >
                  {isMini ? (
                    <PanelLeftOpen className="w-4 h-4" />
                  ) : (
                    <PanelLeftClose className="w-4 h-4" />
                  )}
                </button>
              )
            )}
          </div>

          {/* Student Profile Summary Box */}
          {isMini ? (
            <div className="flex flex-col items-center gap-2 mb-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onSelectSection('profile')}
                title={`${displayName} (${studentId})`}
                className="bg-transparent border-0 p-0 cursor-pointer"
              >
                <img
                  src={felegeSealImg}
                  alt={displayName}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-[#E5B53B]/80 bg-[#2C040B]"
                />
              </button>
            </div>
          ) : (
            <div className={`rounded-2xl p-3 mb-3.5 shrink-0 ${styles.studentCard}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={felegeSealImg}
                    alt={displayName}
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-[#E5B53B]/75 shrink-0 bg-[#2C040B]"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white leading-tight mb-0 truncate">
                      {displayName}
                    </p>
                    <p className="text-[11px] text-white/75 leading-tight mb-0 truncate">
                      {t.studentGreetingAm}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenNotifications}
                  aria-label={t.notificationsTitle}
                  className="relative bg-transparent border-0 p-1 text-white/85 hover:text-[#F6D57A] cursor-pointer shrink-0"
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-[#E5B53B] text-[#3D050F] text-[9px] font-bold px-1.5 py-0.5">
                      {unreadCount}
                    </span>
                  )}
                </button>
              </div>

              <div className="mt-2.5 text-[11px] text-white/80">
                {isGuest ? t.guestBadge : `${t.studentIdLabel} ${studentId}`}
              </div>

              <div className="mt-1.5">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${styles.gradePill}`}
                >
                  <Award className="w-3 h-3" />
                  <span>{isGuest ? t.guestBadge : t.gradeLabel}</span>
                </span>
              </div>
            </div>
          )}

          {/* Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="flex-1 min-h-0 overflow-y-auto space-y-0.5 pr-0.5"
          >
            {t.navItems.map((item) => {
              const Icon = navIconMap[item.id] || Home;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={isMini ? item.label : undefined}
                  onClick={() => {
                    onSelectSection(item.id);
                    if (isDrawer && onCloseDrawer) onCloseDrawer();
                  }}
                  className={`w-full flex items-center rounded-xl text-[13px] cursor-pointer ${
                    isMini
                      ? 'justify-center px-2 py-2.5'
                      : 'gap-2.5 px-3 py-2 text-left'
                  } ${styles.navBtn} ${
                    isActive ? styles.navBtnActive : styles.navBtnIdle
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {!isMini && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Motto + Sign Out */}
        <div
          className={`pt-3 mt-2 border-t border-white/12 shrink-0 flex items-center ${
            isMini ? 'justify-center' : 'justify-between gap-2 px-1'
          }`}
        >
          {!isMini && (
            <span className="text-[11px] font-medium text-[#E5B53B] tracking-wide truncate">
              {t.motto}
            </span>
          )}
          <button
            type="button"
            onClick={onSignOut}
            title={t.signOutLabel}
            aria-label={t.signOutLabel}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-white/80 hover:text-white hover:bg-white/10 border-0 bg-transparent cursor-pointer shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
            {!isMini && <span>{t.signOutLabel}</span>}
          </button>
        </div>
      </aside>
    );
  };

  return (
    <>
      {/* Desktop Fixed/Collapsible Sidebar */}
      <div className="hidden lg:block h-full">{renderSidebarBody(false)}</div>

      {/* Tablet & Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className={`fixed inset-0 ${styles.drawerBackdrop}`}
            onClick={onCloseDrawer}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full shadow-2xl">
            {renderSidebarBody(true)}
          </div>
        </div>
      )}
    </>
  );
};
