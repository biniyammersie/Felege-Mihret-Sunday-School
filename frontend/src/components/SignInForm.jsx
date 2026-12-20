import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import styles from './SignInForm.module.css';

export const SignInForm = ({ t, variant, onAuthSuccess }) => {
  const isMobile = variant === 'mobile';

  const [view, setView] = useState('signin');
  const [successMode, setSuccessMode] = useState('student');

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [capsLock, setCapsLock] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shakeForm, setShakeForm] = useState(false);
  const [errors, setErrors] = useState({});

  const [resetIdentifier, setResetIdentifier] = useState('');
  const [resetError, setResetError] = useState(undefined);
  const [resetSending, setResetSending] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const [selectedTopic, setSelectedTopic] = useState(
    t.freeAccessView.topics[0]
  );

  const activeTopic = useMemo(() => {
    return (
      t.freeAccessView.topics.find((topic) => topic.id === selectedTopic.id) ??
      t.freeAccessView.topics[0]
    );
  }, [t.freeAccessView.topics, selectedTopic.id]);

  const identifierType = useMemo(() => {
    const trimmed = identifier.trim();
    if (!trimmed) return null;
    if (/^FM[-_]?\d+/i.test(trimmed)) return 'id';
    if (trimmed.includes('@')) return 'email';
    return null;
  }, [identifier]);

  const triggerShake = () => {
    setShakeForm(true);
    window.setTimeout(() => setShakeForm(false), 420);
  };

  const handlePasswordKey = (e) => {
    if (typeof e.getModifierState === 'function') {
      setCapsLock(e.getModifierState('CapsLock'));
    }
  };

  const handleFillDemo = () => {
    setIdentifier('FM-0248');
    setPassword('felege1979');
    setErrors({});
  };

  const validateSignIn = () => {
    const nextErrors = {};
    const trimmedId = identifier.trim();

    if (!trimmedId) {
      nextErrors.identifier = t.errors.identifierRequired;
    } else if (
      !/^FM[-_]?\d{3,6}$/i.test(trimmedId) &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedId)
    ) {
      nextErrors.identifier = t.errors.identifierInvalid;
    }

    if (!password) {
      nextErrors.password = t.errors.passwordRequired;
    } else if (password.length < 4) {
      nextErrors.password = t.errors.passwordShort;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSignInSubmit = (e) => {
    e.preventDefault();
    if (!validateSignIn()) {
      triggerShake();
      return;
    }
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      if (onAuthSuccess) {
        onAuthSuccess({
          mode: 'student',
          userId: identifier.trim().toUpperCase(),
          name: 'Selam',
        });
        return;
      }
      setSuccessMode('student');
      setView('success');
    }, 450);
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    const val = resetIdentifier.trim();
    if (!val) {
      setResetError(t.errors.identifierRequired);
      triggerShake();
      return;
    }
    setResetError(undefined);
    setResetSending(true);
    window.setTimeout(() => {
      setResetSending(false);
      setResetSent(true);
    }, 550);
  };

  const handleGuestContinue = () => {
    if (onAuthSuccess) {
      onAuthSuccess({
        mode: 'guest',
        userId: 'GUEST',
        name: 'Guest',
        topic: activeTopic,
      });
      return;
    }
    setSuccessMode('guest');
    setView('success');
  };

  const labelClass = isMobile
    ? 'form-label flex items-center gap-2 text-[13px] font-semibold text-white mb-1.5'
    : 'form-label block text-sm font-semibold text-[#580917] mb-1.5';

  const getInputClass = (hasError, withLeftIcon = false) =>
    isMobile
      ? `form-control ${styles.mobileInput} ${hasError ? styles.mobileInputError : ''}`
      : `form-control ${styles.lightInput} ${
          withLeftIcon ? styles.lightInputWithIcon : ''
        } ${hasError ? styles.lightInputError : ''}`;

  // 1. FORGOT PASSWORD VIEW
  if (view === 'forgot') {
    return (
      <div
        className={`${styles.fadeSlide} ${
          isMobile ? `rounded-2xl p-5 text-white ${styles.mobileGlassCard}` : ''
        } ${shakeForm ? styles.shake : ''}`}
      >
        <button
          type="button"
          onClick={() => {
            setView('signin');
            setResetSent(false);
            setResetError(undefined);
          }}
          className={`btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold mb-4 ${
            isMobile
              ? 'text-[#F6D57A] hover:text-white'
              : 'text-[#580917]/75 hover:text-[#580917]'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {t.forgotView.backToSignIn}
        </button>

        <div className="flex items-center gap-2.5 mb-2">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isMobile
                ? 'bg-[#E5B53B]/20 text-[#F6D57A]'
                : 'bg-[#580917]/10 text-[#580917]'
            }`}
          >
            <KeyRound className="w-4.5 h-4.5" />
          </div>
          <h2
            className={`font-serif text-2xl font-bold mb-0 ${
              isMobile ? 'text-white' : 'text-[#580917]'
            }`}
          >
            {t.forgotView.title}
          </h2>
        </div>

        <p
          className={`text-sm mb-5 leading-relaxed ${
            isMobile ? 'text-white/80' : 'text-[#6E6259]'
          }`}
        >
          {t.forgotView.subtitle}
        </p>

        {resetSent ? (
          <div
            className={`rounded-2xl p-4 border ${styles.fadeSlide} ${
              isMobile
                ? 'bg-[#E5B53B]/15 border-[#E5B53B]/50 text-white'
                : 'bg-[#FBF4E2] border-[#E5B53B]/60 text-[#4B0D18]'
            }`}
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  isMobile ? 'text-[#F6D57A]' : 'text-[#B88218]'
                }`}
              />
              <div>
                <p className="font-semibold text-sm mb-0">{t.forgotView.sentTitle}</p>
                <p
                  className={`text-xs mt-1 mb-0 leading-relaxed ${
                    isMobile ? 'text-white/85' : 'text-[#6E6259]'
                  }`}
                >
                  {t.forgotView.sentDescription}
                </p>
                <p
                  className={`text-[11px] mt-2 mb-0 font-medium ${
                    isMobile ? 'text-[#F6D57A]' : 'text-[#580917]'
                  }`}
                >
                  {t.forgotView.secretariatNote}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleResetSubmit} noValidate className="space-y-4">
            <div>
              <label htmlFor={`reset-id-${variant}`} className={labelClass}>
                {t.forgotView.inputLabel}
              </label>
              <div className="relative">
                {!isMobile && (
                  <UserRound className="w-4 h-4 text-[#8E8278] position-absolute top-50 start-0 translate-middle-y ms-3.5 pointer-events-none" />
                )}
                <input
                  id={`reset-id-${variant}`}
                  type="text"
                  value={resetIdentifier}
                  onChange={(e) => {
                    setResetIdentifier(e.target.value);
                    if (resetError) setResetError(undefined);
                  }}
                  placeholder={t.forgotView.inputPlaceholder}
                  className={getInputClass(Boolean(resetError), !isMobile)}
                />
              </div>
              {resetError && (
                <p
                  className={`mt-1.5 mb-0 flex items-center gap-1.5 text-xs ${
                    isMobile ? 'text-[#FCA5A5]' : 'text-red-600'
                  }`}
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {resetError}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={resetSending}
              className={`btn w-100 flex items-center justify-center gap-2 ${styles.goldPrimaryBtn}`}
            >
              {resetSending ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                  />
                  {t.forgotView.sendingButton}
                </>
              ) : (
                <>
                  {t.forgotView.sendButton}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    );
  }

  // 2. FREE ACCESS VIEW
  if (view === 'free-access') {
    return (
      <div
        className={`${styles.fadeSlide} ${
          isMobile ? `rounded-2xl p-5 text-white ${styles.mobileGlassCard}` : ''
        }`}
      >
        <button
          type="button"
          onClick={() => setView('signin')}
          className={`btn btn-link p-0 text-decoration-none inline-flex items-center gap-1.5 text-xs font-semibold mb-3.5 ${
            isMobile
              ? 'text-[#F6D57A] hover:text-white'
              : 'text-[#580917]/75 hover:text-[#580917]'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {t.freeAccessView.backToSignIn}
        </button>

        <div className="flex items-center gap-2.5 mb-2">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isMobile
                ? 'bg-[#E5B53B]/20 text-[#F6D57A]'
                : 'bg-[#580917]/10 text-[#580917]'
            }`}
          >
            <UserRound className="w-4.5 h-4.5" />
          </div>
          <h2
            className={`font-serif text-2xl font-bold mb-0 ${
              isMobile ? 'text-white' : 'text-[#580917]'
            }`}
          >
            {t.freeAccessView.title}
          </h2>
        </div>

        <p
          className={`text-sm mb-3.5 leading-relaxed ${
            isMobile ? 'text-white/80' : 'text-[#6E6259]'
          }`}
        >
          {t.freeAccessView.subtitle}
        </p>

        <div className="space-y-2 mb-4">
          {t.freeAccessView.topics.map((topic) => {
            const isSelected = activeTopic.id === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`w-full text-left rounded-xl p-2.5 border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  isMobile
                    ? isSelected
                      ? 'bg-[#E5B53B]/20 border-[#E5B53B] text-white'
                      : 'bg-white/5 border-white/15 text-white/85 hover:bg-white/10'
                    : isSelected
                      ? 'bg-[#FBF3DF] border-[#E5B53B] ring-2 ring-[#E5B53B]/25 text-[#4B0D18]'
                      : 'bg-white border-[#E5DCCD] hover:border-[#CBBBA3] text-[#4B0D18]'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate mb-0">{topic.title}</p>
                  <p
                    className={`text-xs truncate mt-0.5 mb-0 ${
                      isMobile ? 'text-white/70' : 'text-[#6E6259]'
                    }`}
                  >
                    {topic.subtitle}
                  </p>
                </div>
                <span
                  className={`badge rounded-pill shrink-0 text-[11px] font-semibold px-2.5 py-1.5 ${
                    isSelected
                      ? 'bg-[#E5B53B] text-[#3D050F]'
                      : isMobile
                        ? 'bg-white/10 text-[#F6D57A]'
                        : 'bg-[#F4EBDA] text-[#580917]'
                  }`}
                >
                  {topic.badge}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleGuestContinue}
          className={`btn w-100 flex items-center justify-center gap-2 ${styles.goldPrimaryBtn}`}
        >
          {t.freeAccessView.enterGuestButton}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  // 3. SIGNED-IN / GUEST READY CONFIRMATION VIEW
  if (view === 'success') {
    const isStudent = successMode === 'student';
    return (
      <div
        className={`card rounded-2xl p-6 border ${styles.fadeSlide} ${
          isMobile
            ? `${styles.mobileGlassCard} border-[#E5B53B]/50 text-white`
            : 'bg-white border-[#E4D9C7] shadow-lg text-[#4B0D18]'
        }`}
      >
        <div className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold mb-4 bg-[#E5B53B]/20 border border-[#E5B53B]/40 w-fit">
          <Sparkles className="w-3.5 h-3.5 text-[#C8941F]" />
          <span className={isMobile ? 'text-[#F6D57A]' : 'text-[#8C6108]'}>
            {isStudent ? t.successView.studentBadge : t.successView.guestBadge}
          </span>
        </div>

        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-full bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0">
            <CheckCircle2
              className={`w-6 h-6 ${
                isMobile ? 'text-emerald-300' : 'text-emerald-600'
              }`}
            />
          </div>
          <div>
            <h2
              className={`font-serif text-2xl font-bold mb-0 ${
                isMobile ? 'text-white' : 'text-[#580917]'
              }`}
            >
              {isStudent ? t.successView.studentTitle : t.successView.guestTitle}
            </h2>
            <p
              className={`text-sm mt-1 mb-0 leading-relaxed ${
                isMobile ? 'text-white/85' : 'text-[#6E6259]'
              }`}
            >
              {isStudent
                ? t.successView.studentSubtitle
                : t.successView.guestSubtitle}
            </p>
          </div>
        </div>

        <div
          className={`mt-5 rounded-xl p-3.5 text-xs ${
            isMobile
              ? 'bg-[#2B040B]/60 border border-white/15 text-white/90'
              : 'bg-[#FDF8EE] border border-[#E6DAC5] text-[#580917]'
          }`}
        >
          {isStudent ? (
            <p className="font-semibold mb-0">
              {identifier.trim() || 'FM-0248'} · {t.successView.studentMeta}
            </p>
          ) : (
            <p className="font-semibold mb-0">
              {t.successView.guestMeta}{' '}
              <span className="text-[#C8941F]">{activeTopic.title}</span>
            </p>
          )}
          <p
            className={`mt-1 mb-0 ${
              isMobile ? 'text-white/70' : 'text-[#6E6259]'
            }`}
          >
            {t.successView.scopeNote}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setView('signin')}
          className={`btn w-100 mt-5 rounded-xl py-3 px-4 text-sm font-semibold ${
            isMobile
              ? 'border border-[#E5B53B] text-[#F6D57A] hover:bg-[#E5B53B]/15'
              : styles.maroonOutlineBtn
          }`}
        >
          {t.successView.signOutButton}
        </button>
      </div>
    );
  }

  // 4. DEFAULT SIGN-IN FORM VIEW
  return (
    <form
      onSubmit={handleSignInSubmit}
      noValidate
      className={`${styles.fadeSlide} ${shakeForm ? styles.shake : ''}`}
    >
      {!isMobile && (
        <div className="mb-5">
          <h2 className="font-serif text-[1.95rem] sm:text-[2.15rem] font-bold text-[#580917] tracking-tight leading-tight mb-0">
            {t.welcomeTitle}
          </h2>
          <p className="mt-1 mb-0 text-[15px] text-[#6E6259]">
            {t.welcomeSubtitle}
          </p>
        </div>
      )}

      {/* Email or Student ID */}
      <div className={isMobile ? 'mb-3' : 'mb-3.5'}>
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={`identifier-${variant}`} className={labelClass}>
            {isMobile && <Mail className="w-4 h-4 text-[#E5B53B] shrink-0" />}
            <span>{t.identifierLabel}</span>
          </label>

          {identifierType && (
            <span
              className={`badge rounded-pill mb-1.5 text-[11px] font-medium px-2.5 py-1 ${
                isMobile
                  ? 'bg-[#E5B53B]/20 text-[#F6D57A]'
                  : 'bg-[#F4EBDA] text-[#580917]'
              }`}
            >
              {identifierType === 'id'
                ? t.studentIdDetected
                : t.emailDetected}
            </span>
          )}
        </div>

        <div className="relative">
          {!isMobile && (
            <UserRound className="w-4 h-4 text-[#8E8278] position-absolute top-50 start-0 translate-middle-y ms-3.5 pointer-events-none" />
          )}

          <input
            id={`identifier-${variant}`}
            type="text"
            autoComplete="username"
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value);
              if (errors.identifier) {
                setErrors((prev) => ({ ...prev, identifier: undefined }));
              }
            }}
            placeholder={t.identifierPlaceholder}
            aria-invalid={Boolean(errors.identifier)}
            className={`${getInputClass(Boolean(errors.identifier), !isMobile)} ${
              identifier ? 'pr-10' : ''
            }`}
          />

          {identifier && (
            <button
              type="button"
              onClick={() => {
                setIdentifier('');
                setErrors((prev) => ({ ...prev, identifier: undefined }));
              }}
              aria-label="Clear input"
              className={`btn btn-sm position-absolute top-50 end-0 translate-middle-y me-2 p-1 rounded-circle border-0 ${
                isMobile
                  ? 'text-white/60 hover:text-white'
                  : 'text-[#8E8278] hover:text-[#580917]'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {errors.identifier && (
          <p
            className={`mt-1.5 mb-0 flex items-center gap-1.5 text-xs ${
              isMobile ? 'text-[#FCA5A5]' : 'text-red-600'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            {errors.identifier}
          </p>
        )}
      </div>

      {/* Password */}
      <div className="mb-3">
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={`password-${variant}`} className={labelClass}>
            {isMobile && <Lock className="w-4 h-4 text-[#E5B53B] shrink-0" />}
            <span>{t.passwordLabel}</span>
          </label>

          {capsLock && (
            <span
              className={`badge rounded-pill mb-1.5 text-[11px] font-medium px-2.5 py-1 ${
                isMobile
                  ? 'bg-amber-400/20 text-amber-200'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {t.capsLockOn}
            </span>
          )}
        </div>

        <div className="relative">
          {!isMobile && (
            <Lock className="w-4 h-4 text-[#8E8278] position-absolute top-50 start-0 translate-middle-y ms-3.5 pointer-events-none" />
          )}

          <input
            id={`password-${variant}`}
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            value={password}
            onKeyUp={handlePasswordKey}
            onKeyDown={handlePasswordKey}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) {
                setErrors((prev) => ({ ...prev, password: undefined }));
              }
            }}
            placeholder={t.passwordPlaceholder}
            aria-invalid={Boolean(errors.password)}
            className={`${getInputClass(Boolean(errors.password), !isMobile)} pr-11`}
          />

          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? t.hidePassword : t.showPassword}
            className={`btn btn-sm position-absolute top-50 end-0 translate-middle-y me-2 p-1.5 rounded-3 border-0 ${
              isMobile
                ? 'text-white/75 hover:text-white'
                : 'text-[#8E8278] hover:text-[#580917]'
            }`}
          >
            {showPassword ? (
              <EyeOff className="w-4.5 h-4.5" />
            ) : (
              <Eye className="w-4.5 h-4.5" />
            )}
          </button>
        </div>

        {errors.password && (
          <p
            className={`mt-1.5 mb-0 flex items-center gap-1.5 text-xs ${
              isMobile ? 'text-[#FCA5A5]' : 'text-red-600'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            {errors.password}
          </p>
        )}
      </div>

      {/* Bootstrap form-check + Quick Demo Fill */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 ${
          isMobile ? 'mb-3.5' : 'mb-4'
        }`}
      >
        <div className="form-check m-0 flex items-center gap-2">
          <input
            id={`remember-${variant}`}
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="form-check-input m-0 cursor-pointer accent-[#E5B53B]"
          />
          <label
            htmlFor={`remember-${variant}`}
            className={`form-check-label text-xs cursor-pointer select-none ${
              isMobile ? 'text-white/80' : 'text-[#6E6259]'
            }`}
          >
            {t.rememberMe}
          </label>
        </div>

        <button
          type="button"
          onClick={handleFillDemo}
          className={`inline-flex items-center gap-1 text-xs font-medium rounded-full px-2.5 py-1 transition-all cursor-pointer ${
            isMobile
              ? 'bg-white/10 hover:bg-white/20 text-[#F6D57A] border border-white/15'
              : 'bg-[#F4EBDA] hover:bg-[#EADBC0] text-[#580917] border-0'
          }`}
        >
          <Sparkles className="w-3 h-3" />
          {t.demoFillLabel}
        </button>
      </div>

      {/* Action Buttons */}
      {isMobile ? (
        <div className={styles.splitPill}>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`${styles.splitSignIn} flex items-center justify-center gap-2 py-3 px-3 font-semibold text-[15px] cursor-pointer disabled:opacity-75`}
          >
            {isSubmitting ? (
              <span
                className="spinner-border spinner-border-sm"
                role="status"
                aria-hidden="true"
              />
            ) : (
              <LogIn className="w-4 h-4 stroke-[2.2]" />
            )}
            <span>{isSubmitting ? t.signingInButton : t.signInButton}</span>
          </button>

          <button
            type="button"
            onClick={() => setView('free-access')}
            className={`${styles.splitFreeAccess} flex items-center justify-center gap-2 py-3 px-3 font-semibold text-[15px] cursor-pointer`}
          >
            <UserRound className="w-4 h-4 stroke-[2.2]" />
            <span>{t.freeAccessButton}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3.5">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`btn flex items-center justify-center gap-2 text-[15px] ${styles.goldPrimaryBtn}`}
          >
            {isSubmitting && (
              <span
                className="spinner-border spinner-border-sm"
                role="status"
                aria-hidden="true"
              />
            )}
            <span>{isSubmitting ? t.signingInButton : t.signInButton}</span>
          </button>

          <button
            type="button"
            onClick={() => setView('free-access')}
            className={`btn text-[15px] ${styles.maroonOutlineBtn}`}
          >
            {t.freeAccessButton}
          </button>
        </div>
      )}

      {/* Forgot Password Link */}
      <div className={`${isMobile ? 'mt-3' : 'mt-4'} text-center`}>
        <button
          type="button"
          onClick={() => setView('forgot')}
          className={`btn btn-link p-0 text-sm font-medium underline underline-offset-4 ${
            isMobile
              ? 'text-white/90 hover:text-[#F6D57A]'
              : 'text-[#580917] hover:text-[#83182B]'
          }`}
        >
          {t.forgotPasswordLink}
        </button>
      </div>
    </form>
  );
};
