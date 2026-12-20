import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Calendar,
  CalendarDays,
  ChevronRight,
  Church,
  ClipboardCheck,
  GraduationCap,
  HandHeart,
  History,
  Home,
  Image as ImageIcon,
  MapPin,
  Megaphone,
  Menu,
  Music,
  Search,
  User,
  Users,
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
import { MobileTileIllustration } from './HomeTileIcons';
import { LanguageToggle } from './LanguageToggle';
import styles from './HomeDashboard.module.css';

const desktopTileIconMap = {
  courses: BookOpen,
  mezmur: Music,
  gallery: ImageIcon,
  volunteer: HandHeart,
  audit: ClipboardCheck,
  flock: Users,
  'church-history': Church,
  'school-history': History,
};

const toneClassMap = {
  mint: styles.toneMint,
  sky: styles.toneSky,
  amber: styles.toneAmber,
  lavender: styles.toneLavender,
  peach: styles.tonePeach,
  teal: styles.toneTeal,
  gold: styles.toneGold,
  rose: styles.toneRose,
};

export const HomeDashboard = ({
  language,
  onLanguageChange,
  session,
  onSignOut,
}) => {
  const t = homeTranslations[language];

  const [activeSection, setActiveSection] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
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

  return (
    <div className={`h-dvh w-full overflow-hidden flex ${styles.workspace}`}>
      {/* Desktop Sidebar & Mobile/Tablet Slide-Over Drawer */}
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
                  className="lg:hidden btn btn-sm rounded-xl p-2 bg-white border border-[#E4DAC9] text-[#580917]"
                >
                  <Menu className="w-5 h-5" />
                </button>

                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#7B6B5C] mb-0 truncate">
                    {t.headerBreadcrumb}
                  </p>
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h1 className="font-serif text-2xl xl:text-[1.9rem] font-bold text-[#580917] leading-tight mb-0">
                      {t.pageTitle}
                    </h1>
                    <span className="text-xs sm:text-sm text-[#6E6259]">
                      {session?.mode === 'guest' ? t.guestWelcome : t.welcomeBack}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="relative w-56 lg:w-64 xl:w-72">
                  <Search className="w-4 h-4 text-[#8E8278] position-absolute top-50 start-0 translate-middle-y ms-3 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className={`form-control ${styles.searchInput}`}
                  />
                </div>

                <LanguageToggle
                  language={language}
                  onChange={onLanguageChange}
                  variant="light"
                />

                <div className="relative">
                  <button
                    type="button"
                    onClick={handleToggleNotifications}
                    aria-label={t.notificationsTitle}
                    className={`relative rounded-full w-9 h-9 flex items-center justify-center cursor-pointer ${styles.bellBtn}`}
                  >
                    <Bell className="w-4 h-4" />
                    {unreadCount > 0 && (
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-[#E5B53B] text-[#3D050F] text-[9px] font-bold px-1.5">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {notificationsOpen && (
                    <div className="position-absolute end-0 mt-2 w-72 rounded-2xl bg-white border border-[#E4DAC9] shadow-xl p-3 z-40">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#580917]">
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
                            className="rounded-xl bg-[#FDF8EE] border border-[#EDE3D0] p-2.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#580917]">
                                {note.title}
                              </span>
                              <span className="text-[10px] text-[#8A7B6D]">
                                {note.time}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#6E6259] mt-1 mb-0">
                              {note.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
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
                <div className={`position-absolute top-0 start-0 w-100 h-100 ${styles.heroDesktopScrim}`} />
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
                <div className={`col-span-12 lg:col-span-6 rounded-2xl p-4 flex flex-col justify-between ${styles.continueCard}`}>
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

                <div className={`col-span-6 lg:col-span-3 rounded-2xl p-4 flex flex-col justify-between ${styles.nextClassCard}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold tracking-[0.12em] text-[#8E6A1C] uppercase">
                      {t.nextClass.eyebrow}
                    </span>
                    <Calendar className="w-4 h-4 text-[#9B7218]" />
                  </div>
                  <div className="my-1.5">
                    <p className="text-lg font-bold text-[#4B0D18] mb-0">
                      {t.nextClass.time}
                    </p>
                    <p className="text-xs text-[#7B6542] mb-0">
                      {t.nextClass.location}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSection('events')}
                    className="btn btn-link p-0 text-start text-xs font-semibold text-[#8C6108] text-decoration-none"
                  >
                    {t.nextClass.link}
                  </button>
                </div>

                <div className={`col-span-6 lg:col-span-3 rounded-2xl p-4 flex flex-col justify-between ${styles.examCard}`}>
                  <span className="text-[10px] font-bold tracking-[0.12em] text-[#2F6F4E] uppercase">
                    {t.exam.eyebrow}
                  </span>
                  <div className="my-1.5">
                    <p className="text-lg font-bold text-[#214430] mb-0">
                      {t.exam.title}
                    </p>
                    <p className="text-xs text-[#426E55] mb-0">
                      {t.exam.countdown}
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveSection('courses')}
                      className="badge rounded-pill border-0 bg-[#CCEAD8] text-[#21593A] font-semibold px-2.5 py-1 text-[11px] cursor-pointer"
                    >
                      {t.exam.countdown}
                    </button>
                  </div>
                </div>
              </div>

              {/* 8 Quick Category Tiles */}
              {filteredCategories.length === 0 ? (
                <div className="rounded-2xl bg-white border border-[#E6DAC7] p-6 text-center text-sm text-[#6E6259]">
                  {t.previewModal.noSearchResults}
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {filteredCategories.map((cat) => {
                    const Icon = desktopTileIconMap[cat.id] || BookOpen;
                    const toneClass = toneClassMap[cat.tone] || styles.toneGold;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveSection(cat.id)}
                        className={`rounded-2xl p-3.5 text-left flex items-center gap-3 cursor-pointer ${styles.categoryCard}`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${toneClass}`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-bold text-[#4B0D18] mb-0 truncate">
                            {cat.title}
                          </p>
                          <p className="text-[11px] text-[#7A6C5E] mb-0 truncate">
                            {cat.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Announcement Footer Bar */}
              <button
                type="button"
                onClick={() => setActiveSection('events')}
                className={`w-full rounded-xl px-4 py-2.5 text-left flex items-center gap-2.5 cursor-pointer shrink-0 ${styles.announcementBar}`}
              >
                <Megaphone className="w-4 h-4 text-[#B43326] shrink-0" />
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
            <div className="flex items-center justify-between gap-2 pb-1 border-b border-[#EADEC6]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Open navigation menu"
                  className="lg:hidden btn btn-sm rounded-xl p-1.5 bg-white border border-[#E4DAC9] text-[#580917]"
                >
                  <Menu className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('home')}
                  className="btn btn-sm rounded-xl bg-white border border-[#E4DAC9] text-[#580917] text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Home className="w-3.5 h-3.5" />
                  {t.pageTitle}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <LanguageToggle
                  language={language}
                  onChange={onLanguageChange}
                  variant="light"
                />
                <button
                  type="button"
                  onClick={handleToggleNotifications}
                  aria-label={t.notificationsTitle}
                  className={`relative rounded-full w-8 h-8 flex items-center justify-center cursor-pointer ${styles.bellBtn}`}
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-[#E5B53B] text-[#3D050F] text-[9px] font-bold px-1.5">
                      {unreadCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {renderInnerPage()}
          </div>
        )}
      </div>

      {/* =========================================================
          2. MOBILE LAYOUT (< 768px) — Home + All 10 Pages
         ========================================================= */}
      <div className="md:hidden w-full h-full flex flex-col justify-between bg-[#FDF8EE] overflow-hidden">
        {activeSection === 'home' ? (
          <div className="flex-1 min-h-0 overflow-y-auto px-4 pt-3 pb-3 space-y-3">
            {/* Mobile Home Header */}
            <header className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] text-[#7B6B5C] mb-0">
                  {t.mobileGreeting}
                </p>
                <h1 className="font-serif text-[1.6rem] font-bold text-[#580917] leading-tight mb-0 truncate">
                  {session?.mode === 'guest'
                    ? t.guestName
                    : session?.name || t.studentName}
                </h1>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <LanguageToggle
                  language={language}
                  onChange={onLanguageChange}
                  variant="light"
                />
                <button
                  type="button"
                  onClick={handleToggleNotifications}
                  aria-label={t.notificationsTitle}
                  className={`relative rounded-full w-9 h-9 flex items-center justify-center cursor-pointer ${styles.bellBtn}`}
                >
                  <Bell className="w-4 h-4" />
                  {unreadCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-[#E5B53B] text-[#3D050F] text-[9px] font-bold px-1.5">
                      {unreadCount}
                    </span>
                  )}
                </button>
              </div>
            </header>

            {notificationsOpen && (
              <div className="rounded-2xl bg-white border border-[#E4DAC9] shadow-md p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#580917]">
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
                    className="rounded-xl bg-[#FDF8EE] border border-[#EDE3D0] p-2"
                  >
                    <p className="text-xs font-semibold text-[#580917] mb-0">
                      {note.title}
                    </p>
                    <p className="text-[11px] text-[#6E6259] mb-0">{note.detail}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Mobile Hero Card */}
            <div className={`relative rounded-2xl overflow-hidden h-[138px] flex items-end p-3.5 text-white ${styles.heroBanner}`}>
              <img
                src={churchHeroImg}
                alt="St. Michael Church, Woldiya"
                className="position-absolute top-0 start-0 w-100 h-100 object-cover object-center"
              />
              <div className={`position-absolute top-0 start-0 w-100 h-100 ${styles.heroMobileScrim}`} />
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
            <div className={`rounded-2xl p-3.5 ${styles.continueCard}`}>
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
                className={`rounded-2xl p-3 text-left flex items-center justify-between gap-1 cursor-pointer ${styles.nextClassCard}`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-[#7A5B1A] mb-1">
                    <Calendar className="w-3 h-3 shrink-0" />
                    <span className="truncate">{t.nextClass.eyebrow}</span>
                  </div>
                  <p className="text-sm font-bold text-[#4B0D18] mb-0">
                    {t.nextClass.time}
                  </p>
                  <p className="text-[10px] text-[#7B6542] mb-0 truncate">
                    {t.nextClass.location}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#7A5B1A] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => setActiveSection('courses')}
                className={`rounded-2xl p-3 text-left cursor-pointer ${styles.examCard}`}
              >
                <div className="flex items-center gap-1 text-[10px] font-bold text-[#2F6F4E] mb-1">
                  <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.exam.eyebrow}</span>
                </div>
                <p className="text-sm font-bold text-[#214430] mb-0">
                  {t.exam.title}
                </p>
                <p className="text-[10px] text-[#426E55] mb-0">
                  {t.exam.countdownLower}
                </p>
              </button>
            </div>

            {/* Mobile 4x2 Illustrated Tiles */}
            <div className="grid grid-cols-4 gap-2">
              {t.categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveSection(cat.id)}
                  className={`rounded-2xl px-1.5 py-2.5 flex flex-col items-center justify-start text-center cursor-pointer ${styles.mobileTileCard}`}
                >
                  <MobileTileIllustration id={cat.id} className="w-10 h-10 mb-1.5" />
                  <span className="text-[10px] font-semibold text-[#4B0D18] leading-tight whitespace-pre-line">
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
          className={`shrink-0 grid grid-cols-4 px-2 py-1.5 ${styles.mobileBottomBar}`}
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
                  isActive ? 'text-[#580917] font-bold' : 'text-[#8C7B6B]'
                }`}
              >
                {isActive && (
                  <span className="position-absolute top-0 w-9 h-[2.5px] rounded-full bg-[#580917]" />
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
