import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Calendar,
  CalendarDays,
  ChevronRight,
  Church,
  GraduationCap,
  Home,
  MapPin,
  Megaphone,
  Menu,
  Music,
  Search,
  User,
  X,
} from 'lucide-react';
import churchHeroImg from '../assets/church-hero.webp';
import { homeTranslations } from '../data/homeData';
import { AuditPage } from '../pages/AuditPage';
import { ChurchHistoryPage } from '../pages/ChurchHistoryPage';
import { CoursesPage } from '../pages/CoursesPage';
import { EventsPage } from '../pages/EventsPage';
import { FlockPage } from '../pages/FlockPage';
import { GalleryPage } from '../pages/GalleryPage';
import { MezmurPage } from '../pages/MezmurPage';
import { ProfilePage } from '../pages/ProfilePage';
import { SchoolHistoryPage } from '../pages/SchoolHistoryPage';
import { VolunteerPage } from '../pages/VolunteerPage';
import { HomeSidebar } from './HomeSidebar';
import { ChurchTileImage } from './HomeTileIcons';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';
import styles from './HomeDashboard.module.css';

export const HomeDashboard = ({
  language,
  onLanguageChange,
  session,
  onSignOut,
  theme = 'light',
  onToggleTheme,
}) => {
  const t = homeTranslations[language];
  const isDark = theme === 'dark';

  const [activeSection, setActiveSection] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(2);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return t.categories;
    return t.categories.filter(
      (cat) =>
        cat.title.toLowerCase().includes(q) ||
        cat.subtitle.toLowerCase().includes(q) ||
        cat.previewSummary.toLowerCase().includes(q)
    );
  }, [searchQuery, t.categories]);

  const activeNavTitle =
    t.navItems.find((item) => item.id === activeSection)?.label || t.pageTitle;

  const handleToggleNotifications = () => {
    setNotificationsOpen((prev) => !prev);
    if (unreadCount > 0) setUnreadCount(0);
  };

  const renderInnerPage = () => {
    switch (activeSection) {
      case 'courses':
        return <CoursesPage />;
      case 'mezmur':
        return <MezmurPage />;
      case 'events':
        return <EventsPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'volunteer':
        return <VolunteerPage />;
      case 'audit':
        return <AuditPage />;
      case 'church-history':
        return <ChurchHistoryPage />;
      case 'school-history':
        return <SchoolHistoryPage />;
      case 'flock':
        return <FlockPage />;
      case 'profile':
        return (
          <ProfilePage
            language={language}
            onLanguageChange={onLanguageChange}
            session={session}
            onSignOut={onSignOut}
          />
        );
      default:
        return null;
    }
  };

  const renderNotificationsPopover = () =>
    notificationsOpen && (
      <div
        className={`position-absolute end-0 mt-2 w-72 rounded-2xl shadow-xl p-3 z-40 ${
          isDark ? styles.popoverSurfaceDark : styles.popoverSurface
        }`}
      >
        <div className="flex items-center justify-between mb-2">
          <span
            className={`text-xs font-bold ${
              isDark ? 'text-[#F6D57A]' : 'text-[#580917]'
            }`}
          >
            {t.notificationsTitle}
          </span>
          <button
            type="button"
            onClick={() => setNotificationsOpen(false)}
            className="btn btn-sm p-0 border-0 text-[#8E8278]"
            aria-label={t.previewModal.close}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="space-y-2">
          {t.notifications.map((note) => (
            <div
              key={note.id}
              className={`rounded-xl p-2.5 border ${
                isDark
                  ? 'bg-[#18070C] border-[#E5B53B]/25'
                  : 'bg-[#FDF8EE] border-[#EDE3D0]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-semibold ${
                    isDark ? 'text-[#F6D57A]' : 'text-[#580917]'
                  }`}
                >
                  {note.title}
                </span>
                <span
                  className={`text-[10px] ${
                    isDark ? 'text-[#C2AB97]' : 'text-[#8A7B6D]'
                  }`}
                >
                  {note.time}
                </span>
              </div>
              <p
                className={`text-[11px] mt-1 mb-0 ${
                  isDark ? 'text-[#DFCFC0]' : 'text-[#6E6259]'
                }`}
              >
                {note.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    );

  return (
    <div
      className={`h-dvh w-full overflow-hidden flex ${styles.workspace} ${
        isDark ? styles.workspaceDark : ''
      }`}
    >
      {/* Desktop Collapsible Sidebar & Mobile/Tablet Slide-Over Drawer */}
      <HomeSidebar
        t={t}
        session={session}
        activeSection={activeSection}
        unreadCount={unreadCount}
        onSelectSection={setActiveSection}
        onOpenNotifications={handleToggleNotifications}
        onSignOut={onSignOut}
        drawerOpen={drawerOpen}
        onCloseDrawer={() => setDrawerOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        theme={theme}
      />

      {/* =========================================================
          1. DESKTOP & TABLET WORKSPACE (>= 768px)
         ========================================================= */}
      <div className="hidden md:flex flex-1 min-w-0 h-full flex-col px-5 lg:px-7 py-4 overflow-y-auto">
        {activeSection === 'home' ? (
          <>
            {/* Home Top Header */}
            <header className="flex flex-wrap items-center justify-between gap-3 shrink-0 mb-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open navigation menu"
                  className={`lg:hidden btn btn-sm rounded-xl p-2 border ${
                    isDark
                      ? 'bg-[#250B13] border-[#E5B53B]/35 text-[#F6D57A]'
                      : 'bg-white border-[#E4DAC9] text-[#580917]'
                  }`}
                >
                  <Menu className="w-5 h-5" />
                </button>

                <div className="min-w-0">
                  <p
                    className={`text-[11px] font-medium mb-0 truncate ${
                      isDark ? 'text-[#C8B29D]' : 'text-[#7B6B5C]'
                    }`}
                  >
                    {t.headerBreadcrumb}
                  </p>
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h1
                      className={`font-serif text-2xl xl:text-[1.9rem] font-bold leading-tight mb-0 ${
                        isDark ? 'text-[#F6D57A]' : 'text-[#580917]'
                      }`}
                    >
                      {t.pageTitle}
                    </h1>
                    <span
                      className={`text-xs sm:text-sm ${
                        isDark ? 'text-[#D6C2AF]' : 'text-[#6E6259]'
                      }`}
                    >
                      {session?.mode === 'guest' ? t.guestWelcome : t.welcomeBack}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Search Bar */}
                <div className="relative w-52 lg:w-60 xl:w-68">
                  <Search
                    className={`w-4 h-4 position-absolute top-50 start-0 translate-middle-y ms-3 pointer-events-none ${
                      isDark ? 'text-[#C8B29D]' : 'text-[#8E8278]'
                    }`}
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className={`form-control ${styles.searchInput} ${
                      isDark ? styles.searchInputDark : ''
                    }`}
                  />
                </div>

                {/* Dark / Light Mode Toggle */}
                <ThemeToggle theme={theme} onToggle={onToggleTheme} />

                {/* Language Switcher */}
                <LanguageToggle
                  language={language}
                  onChange={onLanguageChange}
                  variant={isDark ? 'dark' : 'light'}
                />

                {/* Notification Bell */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={handleToggleNotifications}
                    aria-label={t.notificationsTitle}
                    className={`relative rounded-full w-9 h-9 flex items-center justify-center cursor-pointer ${
                      styles.bellBtn
                    } ${isDark ? styles.bellBtnDark : ''}`}
                  >
                    <Bell className="w-4 h-4" />
                    {unreadCount > 0 && (
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-[#E5B53B] text-[#3D050F] text-[9px] font-bold px-1.5">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {renderNotificationsPopover()}
                </div>
              </div>
            </header>

            {/* Home Main Content Stack */}
            <div className="flex-1 min-h-0 flex flex-col justify-between gap-3">
              {/* Hero Banner */}
              <div
                className={`relative rounded-2xl overflow-hidden min-h-[126px] xl:min-h-[146px] flex items-center px-6 py-4 text-white shrink-0 ${styles.heroBanner}`}
              >
                <img
                  src={churchHeroImg}
                  alt="St. Michael Church, Woldiya"
                  className="position-absolute top-0 start-0 w-100 h-100 object-cover object-center"
                />
                <div
                  className={`position-absolute top-0 start-0 w-100 h-100 ${styles.heroDesktopScrim}`}
                />
                <div className="relative z-10 max-w-lg">
                  <h2 className="font-serif text-2xl xl:text-[1.85rem] font-bold text-[#F3C859] leading-tight mb-1">
                    {t.hero.title}
                  </h2>
                  <p className="text-sm font-medium text-white/95 mb-0.5">
                    {t.hero.subtitle}
                  </p>
                  <p className="text-xs text-white/75 mb-2">{t.hero.since}</p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/45 border border-[#E5B53B]/45 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#F6D57A]">
                    <MapPin className="w-3 h-3" />
                    {t.hero.badge}
                  </span>
                </div>
              </div>

              {/* 3-Column Highlight Row */}
              <div className="grid grid-cols-12 gap-3 shrink-0">
                <div
                  className={`col-span-12 lg:col-span-6 rounded-2xl p-4 flex flex-col justify-between ${
                    styles.continueCard
                  } ${isDark ? styles.continueCardDark : ''}`}
                >
                  <div>
                    <span className="text-[10px] font-bold tracking-[0.14em] text-[#E5B53B] uppercase">
                      {t.continueLearning.eyebrow}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-white mt-0.5 mb-0.5">
                      {t.continueLearning.title}
                    </h3>
                    <p className="text-xs text-white/80 mb-2.5">
                      {t.continueLearning.subtitle}
                    </p>
                  </div>

                  <div>
                    <div className={`${styles.progressTrack} mb-2`}>
                      <div className={styles.progressFill} style={{ width: '60%' }} />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-white/85">
                        {t.continueLearning.progressText}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveSection('courses')}
                        className="btn btn-sm rounded-xl bg-[#E5B53B] hover:bg-[#D9A62A] text-[#3D050F] font-semibold px-3.5 py-1.5 text-xs border-0"
                      >
                        {t.continueLearning.buttonDesktop}
                      </button>
                    </div>
                  </div>
                </div>

                <div
                  className={`col-span-6 lg:col-span-3 rounded-2xl p-4 flex flex-col justify-between ${
                    isDark ? styles.nextClassCardDark : styles.nextClassCard
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold tracking-[0.12em] uppercase ${
                        isDark ? 'text-[#F6D57A]' : 'text-[#8E6A1C]'
                      }`}
                    >
                      {t.nextClass.eyebrow}
                    </span>
                    <Calendar
                      className={`w-4 h-4 ${
                        isDark ? 'text-[#F6D57A]' : 'text-[#9B7218]'
                      }`}
                    />
                  </div>
                  <div className="my-1.5">
                    <p className="text-lg font-bold mb-0">{t.nextClass.time}</p>
                    <p
                      className={`text-xs mb-0 ${
                        isDark ? 'text-[#DFC9A4]' : 'text-[#7B6542]'
                      }`}
                    >
                      {t.nextClass.location}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSection('events')}
                    className={`btn btn-link p-0 text-start text-xs font-semibold text-decoration-none ${
                      isDark ? 'text-[#F6D57A]' : 'text-[#8C6108]'
                    }`}
                  >
                    {t.nextClass.link}
                  </button>
                </div>

                <div
                  className={`col-span-6 lg:col-span-3 rounded-2xl p-4 flex flex-col justify-between ${
                    isDark ? styles.examCardDark : styles.examCard
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold tracking-[0.12em] uppercase ${
                      isDark ? 'text-emerald-300' : 'text-[#2F6F4E]'
                    }`}
                  >
                    {t.exam.eyebrow}
                  </span>
                  <div className="my-1.5">
                    <p className="text-lg font-bold mb-0">{t.exam.title}</p>
                    <p
                      className={`text-xs mb-0 ${
                        isDark ? 'text-emerald-200/80' : 'text-[#426E55]'
                      }`}
                    >
                      {t.exam.countdown}
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveSection('courses')}
                      className={`badge rounded-pill border-0 font-semibold px-2.5 py-1 text-[11px] cursor-pointer ${
                        isDark
                          ? 'bg-emerald-900/80 text-emerald-200'
                          : 'bg-[#CCEAD8] text-[#21593A]'
                      }`}
                    >
                      {t.exam.countdown}
                    </button>
                  </div>
                </div>
              </div>

              {/* 8 Quick Category Tiles with Natural Church Images */}
              {filteredCategories.length === 0 ? (
                <div
                  className={`rounded-2xl border p-6 text-center text-sm ${
                    isDark
                      ? 'bg-[#230C13] border-[#E5B53B]/30 text-[#DFCFC0]'
                      : 'bg-white border-[#E6DAC7] text-[#6E6259]'
                  }`}
                >
                  <p className="mb-2">{t.previewModal.noSearchResults}</p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="btn btn-sm rounded-pill bg-[#E5B53B] text-[#3D050F] font-semibold px-3 py-1 text-xs border-0"
                  >
                    Clear search
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {filteredCategories.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveSection(cat.id)}
                      className={`group rounded-2xl p-3 text-left flex items-center gap-3 cursor-pointer ${
                        isDark ? styles.categoryCardDark : styles.categoryCard
                      }`}
                    >
                      <ChurchTileImage
                        id={cat.id}
                        className="w-11 h-11 rounded-xl"
                      />
                      <div className="min-w-0">
                        <p
                          className={`text-[13px] font-bold mb-0 truncate ${
                            isDark ? 'text-[#F6ECE0]' : 'text-[#4B0D18]'
                          }`}
                        >
                          {cat.title}
                        </p>
                        <p
                          className={`text-[11px] mb-0 truncate ${
                            isDark ? 'text-[#C8B29D]' : 'text-[#7A6C5E]'
                          }`}
                        >
                          {cat.subtitle}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {/* Announcement Footer Bar */}
              <button
                type="button"
                onClick={() => setActiveSection('events')}
                className={`w-full rounded-xl px-4 py-2.5 text-left flex items-center gap-2.5 cursor-pointer shrink-0 ${
                  isDark ? styles.announcementBarDark : styles.announcementBar
                }`}
              >
                <Megaphone
                  className={`w-4 h-4 shrink-0 ${
                    isDark ? 'text-[#F6D57A]' : 'text-[#B43326]'
                  }`}
                />
                <p className="text-xs mb-0 truncate">
                  <strong className="font-bold">{t.announcement.label}</strong>{' '}
                  <span>{t.announcement.text}</span>
                </p>
              </button>
            </div>
          </>
        ) : (
          /* Inner Sidebar Page Workspace (Desktop & Tablet) */
          <div className="flex flex-col gap-3 pb-4">
            <div
              className={`flex items-center justify-between gap-2 pb-2 border-b ${
                isDark ? 'border-[#E5B53B]/20' : 'border-[#EADEC6]'
              }`}
            >
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open navigation menu"
                  className={`lg:hidden btn btn-sm rounded-xl p-1.5 border ${
                    isDark
                      ? 'bg-[#250B13] border-[#E5B53B]/35 text-[#F6D57A]'
                      : 'bg-white border-[#E4DAC9] text-[#580917]'
                  }`}
                >
                  <Menu className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('home')}
                  className={`btn btn-sm rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border ${
                    isDark
                      ? 'bg-[#250B13] border-[#E5B53B]/35 text-[#F6D57A]'
                      : 'bg-white border-[#E4DAC9] text-[#580917]'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  {t.pageTitle}
                </button>
              </div>

              <div className="flex items-center gap-2 relative">
                <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                <LanguageToggle
                  language={language}
                  onChange={onLanguageChange}
                  variant={isDark ? 'dark' : 'light'}
                />
                <button
                  type="button"
                  onClick={handleToggleNotifications}
                  aria-label={t.notificationsTitle}
                  className={`relative rounded-full w-8 h-8 flex items-center justify-center cursor-pointer ${
                    styles.bellBtn
                  } ${isDark ? styles.bellBtnDark : ''}`}
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-[#E5B53B] text-[#3D050F] text-[9px] font-bold px-1.5">
                      {unreadCount}
                    </span>
                  )}
                </button>
                {renderNotificationsPopover()}
              </div>
            </div>

            {renderInnerPage()}
          </div>
        )}
      </div>

      {/* =========================================================
          2. MOBILE LAYOUT (< 768px) — Home + All 10 Pages + Dark Mode
         ========================================================= */}
      <div
        className={`md:hidden w-full h-full flex flex-col justify-between overflow-hidden ${
          isDark ? 'bg-[#14060A] text-[#F6ECE0]' : 'bg-[#FDF8EE] text-[#4B0D18]'
        }`}
      >
        {activeSection === 'home' ? (
          <div className="flex-1 min-h-0 overflow-y-auto px-4 pt-3 pb-3 space-y-3">
            {/* Mobile Home Header */}
            <header className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open menu"
                  className={`btn btn-sm rounded-xl p-1.5 border ${
                    isDark
                      ? 'bg-[#250B13] border-[#E5B53B]/35 text-[#F6D57A]'
                      : 'bg-white border-[#E4DAC9] text-[#580917]'
                  }`}
                >
                  <Menu className="w-4.5 h-4.5" />
                </button>
                <div className="min-w-0">
                  <p
                    className={`text-[11px] mb-0 ${
                      isDark ? 'text-[#C8B29D]' : 'text-[#7B6B5C]'
                    }`}
                  >
                    {t.mobileGreeting}
                  </p>
                  <h1
                    className={`font-serif text-[1.45rem] font-bold leading-tight mb-0 truncate ${
                      isDark ? 'text-[#F6D57A]' : 'text-[#580917]'
                    }`}
                  >
                    {session?.mode === 'guest'
                      ? t.guestName
                      : session?.name || t.studentName}
                  </h1>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                <LanguageToggle
                  language={language}
                  onChange={onLanguageChange}
                  variant={isDark ? 'dark' : 'light'}
                />
                <button
                  type="button"
                  onClick={handleToggleNotifications}
                  aria-label={t.notificationsTitle}
                  className={`relative rounded-full w-8 h-8 flex items-center justify-center cursor-pointer ${
                    styles.bellBtn
                  } ${isDark ? styles.bellBtnDark : ''}`}
                >
                  <Bell className="w-3.5 h-3.5" />
                  {unreadCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-[#E5B53B] text-[#3D050F] text-[9px] font-bold px-1">
                      {unreadCount}
                    </span>
                  )}
                </button>
              </div>
            </header>

            {notificationsOpen && (
              <div
                className={`rounded-2xl shadow-md p-3 space-y-2 border ${
                  isDark
                    ? 'bg-[#240B13] border-[#E5B53B]/35'
                    : 'bg-white border-[#E4DAC9]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold ${
                      isDark ? 'text-[#F6D57A]' : 'text-[#580917]'
                    }`}
                  >
                    {t.notificationsTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotificationsOpen(false)}
                    className="btn btn-sm p-0 border-0 text-[#8E8278]"
                    aria-label={t.previewModal.close}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                {t.notifications.map((note) => (
                  <div
                    key={note.id}
                    className={`rounded-xl p-2 border ${
                      isDark
                        ? 'bg-[#18070C] border-[#E5B53B]/20'
                        : 'bg-[#FDF8EE] border-[#EDE3D0]'
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold mb-0 ${
                        isDark ? 'text-[#F6D57A]' : 'text-[#580917]'
                      }`}
                    >
                      {note.title}
                    </p>
                    <p
                      className={`text-[11px] mb-0 ${
                        isDark ? 'text-[#DFCFC0]' : 'text-[#6E6259]'
                      }`}
                    >
                      {note.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Mobile Hero Card */}
            <div
              className={`relative rounded-2xl overflow-hidden h-[134px] flex items-end p-3.5 text-white ${styles.heroBanner}`}
            >
              <img
                src={churchHeroImg}
                alt="St. Michael Church, Woldiya"
                className="position-absolute top-0 start-0 w-100 h-100 object-cover object-center"
              />
              <div
                className={`position-absolute top-0 start-0 w-100 h-100 ${styles.heroMobileScrim}`}
              />
              <div className="relative z-10 w-full">
                <span className="inline-block rounded-full bg-black/50 px-2.5 py-0.5 text-[9px] font-semibold tracking-wider text-white/95 mb-1">
                  {t.hero.badge}
                </span>
                <h2 className="font-serif text-[1.15rem] font-bold text-white leading-tight mb-0.5">
                  {t.hero.title}
                </h2>
                <p className="text-[11px] text-white/85 mb-0 flex items-center gap-1">
                  <Church className="w-3 h-3 text-[#E5B53B]" />
                  <span>{t.hero.subtitle}</span>
                </p>
              </div>
            </div>

            {/* Mobile Continue Learning */}
            <div
              className={`rounded-2xl p-3.5 ${styles.continueCard} ${
                isDark ? styles.continueCardDark : ''
              }`}
            >
              <span className="text-[10px] font-bold tracking-[0.14em] text-[#E5B53B] uppercase">
                {t.continueLearning.eyebrow}
              </span>
              <h3 className="font-serif text-lg font-bold text-white mt-0.5 mb-0">
                {t.continueLearning.title}
              </h3>
              <p className="text-[11px] text-white/80 mb-2">
                {t.continueLearning.subtitle}
              </p>
              <div className={`${styles.progressTrack} mb-2`}>
                <div className={styles.progressFill} style={{ width: '60%' }} />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] text-white/85">
                  {t.continueLearning.mobileProgressText}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveSection('courses')}
                  className="btn btn-sm rounded-xl bg-[#E5B53B] text-[#3D050F] font-bold px-3.5 py-1 text-xs border-0"
                >
                  {t.continueLearning.buttonMobile}
                </button>
              </div>
            </div>

            {/* Mobile 2-Column Info Cards */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setActiveSection('events')}
                className={`rounded-2xl p-3 text-left flex items-center justify-between gap-1 cursor-pointer ${
                  isDark ? styles.nextClassCardDark : styles.nextClassCard
                }`}
              >
                <div className="min-w-0">
                  <div
                    className={`flex items-center gap-1 text-[10px] font-bold mb-1 ${
                      isDark ? 'text-[#F6D57A]' : 'text-[#7A5B1A]'
                    }`}
                  >
                    <Calendar className="w-3 h-3 shrink-0" />
                    <span className="truncate">{t.nextClass.eyebrow}</span>
                  </div>
                  <p className="text-sm font-bold mb-0">{t.nextClass.time}</p>
                  <p
                    className={`text-[10px] mb-0 truncate ${
                      isDark ? 'text-[#DFC9A4]' : 'text-[#7B6542]'
                    }`}
                  >
                    {t.nextClass.location}
                  </p>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${
                    isDark ? 'text-[#F6D57A]' : 'text-[#7A5B1A]'
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={() => setActiveSection('courses')}
                className={`rounded-2xl p-3 text-left cursor-pointer ${
                  isDark ? styles.examCardDark : styles.examCard
                }`}
              >
                <div
                  className={`flex items-center gap-1 text-[10px] font-bold mb-1 ${
                    isDark ? 'text-emerald-300' : 'text-[#2F6F4E]'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.exam.eyebrow}</span>
                </div>
                <p className="text-sm font-bold mb-0">{t.exam.title}</p>
                <p
                  className={`text-[10px] mb-0 ${
                    isDark ? 'text-emerald-200/80' : 'text-[#426E55]'
                  }`}
                >
                  {t.exam.countdownLower}
                </p>
              </button>
            </div>

            {/* Mobile 4x2 Natural Church Icon Tiles */}
            <div className="grid grid-cols-4 gap-2">
              {t.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveSection(cat.id)}
                  className={`group rounded-2xl px-1.5 py-2 flex flex-col items-center justify-start text-center cursor-pointer ${
                    isDark ? styles.mobileTileCardDark : styles.mobileTileCard
                  }`}
                >
                  <ChurchTileImage
                    id={cat.id}
                    className="w-11 h-11 rounded-xl mb-1.5"
                  />
                  <span
                    className={`text-[10px] font-semibold leading-tight whitespace-pre-line ${
                      isDark ? 'text-[#F6ECE0]' : 'text-[#4B0D18]'
                    }`}
                  >
                    {cat.mobileTitle}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Mobile Inner Page with Maroon Top Bar */
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            <div className="bg-[#580917] text-white px-3.5 py-2.5 flex items-center justify-between gap-2 shrink-0 shadow-sm">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => setActiveSection('home')}
                  aria-label="Back to Home"
                  className="btn btn-sm p-1 text-[#E5B53B] border-0"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <span className="font-serif text-base font-bold truncate">
                  {activeNavTitle}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                <button
                  type="button"
                  onClick={() => setActiveSection('home')}
                  aria-label="Go Home"
                  className="btn btn-sm p-1.5 text-[#E5B53B] border-0"
                >
                  <Home className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open menu"
                  className="btn btn-sm p-1.5 text-white border-0"
                >
                  <Menu className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3.5">
              {renderInnerPage()}
            </div>
          </div>
        )}

        {/* Sticky Mobile Bottom Tab Bar */}
        <nav
          aria-label="Mobile navigation"
          className={`shrink-0 grid grid-cols-4 px-2 py-1.5 ${
            isDark ? styles.mobileBottomBarDark : styles.mobileBottomBar
          }`}
        >
          {t.mobileTabs.map((tab) => {
            const isActive =
              activeSection === tab.id ||
              (tab.id === 'home' &&
                !['mezmur', 'events', 'profile'].includes(activeSection));
            const TabIcon =
              tab.id === 'home'
                ? Home
                : tab.id === 'mezmur'
                  ? Music
                  : tab.id === 'events'
                    ? CalendarDays
                    : User;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id)}
                className={`relative flex flex-col items-center justify-center py-1 border-0 bg-transparent cursor-pointer ${
                  isActive
                    ? isDark
                      ? 'text-[#F6D57A] font-bold'
                      : 'text-[#580917] font-bold'
                    : isDark
                      ? 'text-[#9F8B79]'
                      : 'text-[#8C7B6B]'
                }`}
              >
                {isActive && (
                  <span
                    className={`position-absolute top-0 w-9 h-[2.5px] rounded-full ${
                      isDark ? 'bg-[#E5B53B]' : 'bg-[#580917]'
                    }`}
                  />
                )}
                <TabIcon className="w-4.5 h-4.5 mb-0.5 mt-0.5" />
                <span className="text-[10px] leading-none">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
