import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Check,
  Download,
  AlertCircle,
} from 'lucide-react';
import { EVENTICS_IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import {
  buildPlannerWhatsAppMessage,
  buildWhatsAppHref,
  downloadEventICS,
  trackWhatsAppClick,
} from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface EventPlannerProps {
  preselectedStyle?: string;
}

const STYLE_IMAGES: Record<string, string> = {
  'Royal Elegance': EVENTICS_IMAGES.heroWeddingStage,
  'Floral Romance': EVENTICS_IMAGES.nikkahPavilion,
  'Traditional Pakistani': EVENTICS_IMAGES.mehndiCelebration,
  'Modern Minimal': EVENTICS_IMAGES.decoratedVenueAfter,
  'Customized Theme': EVENTICS_IMAGES.heroWeddingStage,
};

const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function formatISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const EventPlanner: React.FC<EventPlannerProps> = ({ preselectedStyle }) => {
  const { t, isUrdu } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState<string>('');
  const [eventDate, setEventDate] = useState<string>('');
  const [guestCount, setGuestCount] = useState<string>('');
  const [eventStyle, setEventStyle] = useState<string>(preselectedStyle || '');
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [cityOrVenue, setCityOrVenue] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [calendarMonth, setCalendarMonth] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );

  useEffect(() => {
    if (preselectedStyle) {
      setEventStyle(preselectedStyle);
    }
  }, [preselectedStyle]);

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<{ date: Date; iso: string; disabled: boolean } | null> = [];
    for (let i = 0; i < firstDayIndex; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      cells.push({
        date,
        iso: formatISODate(date),
        disabled: date < today,
      });
    }
    return cells;
  }, [calendarMonth, today]);

  const goPrevMonth = () => {
    setCalendarMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
    );
  };

  const goNextMonth = () => {
    setCalendarMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
    );
  };

  const handleNext = () => {
    setErrorMsg('');
    if (step === 1 && !eventType) {
      setErrorMsg(t.planner.validationEventType);
      return;
    }
    if (step === 3 && !guestCount) {
      setErrorMsg(t.planner.validationGuestCount);
      return;
    }
    if (step === 4 && !eventStyle) {
      setErrorMsg(t.planner.validationStyle);
      return;
    }
    if (step < 5) {
      setStep((s) => s + 1);
    }
  };

  const handlePrev = () => {
    setErrorMsg('');
    if (step > 1) setStep((s) => s - 1);
  };

  const validateFinalStep = (): boolean => {
    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg(t.planner.validationName);
      return false;
    }
    const digitsOnly = phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      setErrorMsg(t.planner.validationPhone);
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleWhatsAppSubmit = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateFinalStep()) {
      e.preventDefault();
      return;
    }
    trackWhatsAppClick('event_planner_submission', eventType || 'planner');
  };

  const handleSaveICS = () => {
    if (!eventDate) return;
    downloadEventICS({
      eventType: eventType || 'Celebration',
      eventDate,
      eventStyle: eventStyle || 'Custom',
      cityOrVenue,
    });
  };

  const whatsappMessage = buildPlannerWhatsAppMessage(
    {
      eventType: eventType || t.planner.eventTypes[0],
      eventDate,
      guestCount: guestCount || t.planner.guestOptions[6],
      eventStyle: eventStyle || 'Customized Theme',
      fullName: fullName.trim(),
      phoneNumber: phoneNumber.trim(),
      cityOrVenue: cityOrVenue.trim(),
      additionalNotes: additionalNotes.trim(),
    },
    isUrdu
  );

  const progressPercent = (step / 5) * 100;

  return (
    <section id="planner" className="w-full bg-[#FAF8F3] py-20 lg:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-[680px] mx-auto mb-12">
          <span
            className={`block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3 ${
              isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
            }`}
          >
            {t.planner.eyebrow}
          </span>
          <h2
            className={`text-balance text-[#0A0A0A] mb-4 ${
              isUrdu
                ? 'urdu-heading text-3xl sm:text-4xl'
                : 'font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal'
            }`}
          >
            {t.planner.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] text-[15px] sm:text-base leading-relaxed ${
              isUrdu ? 'urdu-prose' : 'font-sans-luxury'
            }`}
          >
            {t.planner.subtitle}
          </p>
        </div>

        {/* Main Planner Container */}
        <div className="bg-[#FFFFFF] border border-[#E5E2DA] p-6 sm:p-10 lg:p-12">
          {/* Progress Header & Animated Bar */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span
                className={`text-xs uppercase tracking-[0.18em] text-[#B8963E] font-medium tabular-nums ${
                  isUrdu ? 'font-urdu text-sm tracking-normal' : ''
                }`}
              >
                {t.planner.stepLabel} {step} {t.planner.ofLabel} 5 — {t.planner.steps[step - 1]}
              </span>
              <span className="text-xs text-[#6B6B6B] tabular-nums">{progressPercent}%</span>
            </div>

            <div className="w-full h-[2px] bg-[#E5E2DA] overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: 'easeOut' }}
                className="h-full bg-[#B8963E]"
              />
            </div>

            {/* Stepper Navigation Buttons */}
            <div className="hidden sm:grid grid-cols-5 gap-2 mt-4">
              {t.planner.steps.map((label, idx) => {
                const sNum = idx + 1;
                const isDone = sNum < step;
                const isCurrent = sNum === step;
                const canJump = sNum <= step;
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={!canJump}
                    onClick={() => {
                      if (canJump) {
                        setErrorMsg('');
                        setStep(sNum);
                      }
                    }}
                    className={`text-start py-1.5 text-[11px] tracking-[0.12em] uppercase transition-colors border-b ${
                      isCurrent
                        ? 'border-[#B8963E] text-[#0A0A0A] font-medium'
                        : isDone
                        ? 'border-[#E5E2DA] text-[#B8963E] cursor-pointer hover:text-[#0A0A0A]'
                        : 'border-transparent text-[#6B6B6B]/60 cursor-not-allowed'
                    } ${isUrdu ? 'font-urdu text-xs tracking-normal' : ''}`}
                  >
                    <span className="tabular-nums me-1.5">0{sNum}.</span>
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: isUrdu ? -12 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: isUrdu ? 12 : -12 }}
              transition={{ duration: 0.24 }}
              className="min-h-[300px]"
            >
              {/* STEP 1 — EVENT TYPE */}
              {step === 1 && (
                <div>
                  <h3
                    className={`text-[#0A0A0A] mb-6 ${
                      isUrdu
                        ? 'urdu-heading text-2xl'
                        : 'font-editorial text-2xl font-normal'
                    }`}
                  >
                    {t.planner.step1Title}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {t.planner.eventTypes.map((typeOption) => {
                      const active = eventType === typeOption;
                      return (
                        <button
                          key={typeOption}
                          type="button"
                          onClick={() => {
                            setEventType(typeOption);
                            setErrorMsg('');
                          }}
                          className={`px-4 py-3.5 text-sm border transition-all text-start flex items-center justify-between gap-2 cursor-pointer min-h-[48px] ${
                            active
                              ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#0A0A0A]'
                              : 'bg-[#FAF8F3] text-[#0A0A0A] border-[#E5E2DA] hover:border-[#B8963E]'
                          } ${isUrdu ? 'font-urdu text-base' : ''}`}
                        >
                          <span className="truncate">{typeOption}</span>
                          {active && <Check className="w-4 h-4 text-[#D4B45C] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2 — EVENT DATE */}
              {step === 2 && (
                <div>
                  <h3
                    className={`text-[#0A0A0A] mb-2 ${
                      isUrdu
                        ? 'urdu-heading text-2xl'
                        : 'font-editorial text-2xl font-normal'
                    }`}
                  >
                    {t.planner.step2Title}
                  </h3>
                  <p
                    className={`text-sm text-[#6B6B6B] mb-6 ${
                      isUrdu ? 'urdu-prose' : ''
                    }`}
                  >
                    {t.planner.step2Subtitle}
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Interactive Month Calendar */}
                    <div className="lg:col-span-7 border border-[#E5E2DA] bg-[#FAF8F3] p-5" dir="ltr">
                      <div className="flex items-center justify-between mb-4">
                        <button
                          type="button"
                          onClick={goPrevMonth}
                          aria-label="Previous month"
                          className="w-9 h-9 flex items-center justify-center border border-[#E5E2DA] bg-[#FFFFFF] text-[#0A0A0A] hover:border-[#B8963E] cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="font-editorial text-lg text-[#0A0A0A]">
                          {MONTHS_EN[calendarMonth.getMonth()]} {calendarMonth.getFullYear()}
                        </span>
                        <button
                          type="button"
                          onClick={goNextMonth}
                          aria-label="Next month"
                          className="w-9 h-9 flex items-center justify-center border border-[#E5E2DA] bg-[#FFFFFF] text-[#0A0A0A] hover:border-[#B8963E] cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center mb-2">
                        {WEEKDAYS_EN.map((day) => (
                          <span
                            key={day}
                            className="text-[11px] uppercase tracking-[0.12em] text-[#6B6B6B] py-1"
                          >
                            {day}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1">
                        {calendarDays.map((cell, idx) => {
                          if (!cell) {
                            return <div key={`empty-${idx}`} className="h-10" />;
                          }
                          const isSelected = eventDate === cell.iso;
                          return (
                            <button
                              key={cell.iso}
                              type="button"
                              disabled={cell.disabled}
                              onClick={() => setEventDate(cell.iso)}
                              className={`h-10 text-sm tabular-nums transition-colors flex items-center justify-center ${
                                cell.disabled
                                  ? 'text-[#6B6B6B]/35 cursor-not-allowed'
                                  : isSelected
                                  ? 'bg-[#B8963E] text-[#FFFFFF] font-medium cursor-pointer'
                                  : 'bg-[#FFFFFF] text-[#0A0A0A] hover:border hover:border-[#B8963E] cursor-pointer'
                              }`}
                            >
                              {cell.date.getDate()}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Direct Date Input & ICS Quick Preview */}
                    <div className="lg:col-span-5 flex flex-col gap-4 bg-[#FAF8F3] border border-[#E5E2DA] p-5">
                      <label className="block">
                        <span
                          className={`block text-xs uppercase tracking-[0.15em] text-[#6B6B6B] mb-2 ${
                            isUrdu ? 'font-urdu text-sm tracking-normal' : ''
                          }`}
                        >
                          {t.planner.step2InputLabel}
                        </span>
                        <div className="relative">
                          <input
                            type="date"
                            min={formatISODate(today)}
                            value={eventDate}
                            onChange={(e) => {
                              setEventDate(e.target.value);
                              if (e.target.value) {
                                const parsed = new Date(`${e.target.value}T00:00:00`);
                                if (!Number.isNaN(parsed.getTime())) {
                                  setCalendarMonth(new Date(parsed.getFullYear(), parsed.getMonth(), 1));
                                }
                              }
                            }}
                            className="w-full bg-[#FFFFFF] border border-[#E5E2DA] px-4 py-3 text-sm text-[#0A0A0A] focus:border-[#B8963E] outline-none"
                          />
                        </div>
                      </label>

                      <div className="pt-3 border-t border-[#E5E2DA]">
                        <div className="flex items-center gap-2 text-sm text-[#0A0A0A]">
                          <CalendarIcon className="w-4 h-4 text-[#B8963E] shrink-0" />
                          {eventDate ? (
                            <span className="tabular-nums font-medium">
                              {t.planner.step2Selected} {eventDate}
                            </span>
                          ) : (
                            <span className={`text-[#6B6B6B] ${isUrdu ? 'urdu-prose' : ''}`}>
                              {t.planner.step2Undecided}
                            </span>
                          )}
                        </div>
                      </div>

                      {eventDate && (
                        <button
                          type="button"
                          onClick={handleSaveICS}
                          className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] border border-[#B8963E] text-[#0A0A0A] hover:bg-[#B8963E] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{t.planner.saveDateBtn}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 — GUEST COUNT */}
              {step === 3 && (
                <div>
                  <h3
                    className={`text-[#0A0A0A] mb-6 ${
                      isUrdu
                        ? 'urdu-heading text-2xl'
                        : 'font-editorial text-2xl font-normal'
                    }`}
                  >
                    {t.planner.step3Title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {t.planner.guestOptions.map((option) => {
                      const active = guestCount === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setGuestCount(option);
                            setErrorMsg('');
                          }}
                          className={`px-5 py-4 border text-sm transition-all flex items-center justify-between gap-2 cursor-pointer min-h-[54px] tabular-nums ${
                            active
                              ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#0A0A0A]'
                              : 'bg-[#FAF8F3] text-[#0A0A0A] border-[#E5E2DA] hover:border-[#B8963E]'
                          } ${isUrdu ? 'font-urdu text-base' : ''}`}
                        >
                          <span>{option}</span>
                          {active && <Check className="w-4 h-4 text-[#D4B45C] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4 — EVENT STYLE */}
              {step === 4 && (
                <div>
                  <h3
                    className={`text-[#0A0A0A] mb-6 ${
                      isUrdu
                        ? 'urdu-heading text-2xl'
                        : 'font-editorial text-2xl font-normal'
                    }`}
                  >
                    {t.planner.step4Title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {t.planner.styleOptions.map((styleOpt) => {
                      const active = eventStyle === styleOpt.id || eventStyle === styleOpt.label;
                      return (
                        <button
                          key={styleOpt.id}
                          type="button"
                          onClick={() => {
                            setEventStyle(isUrdu ? styleOpt.label : styleOpt.id);
                            setErrorMsg('');
                          }}
                          className={`group text-start border transition-all flex flex-col overflow-hidden cursor-pointer ${
                            active
                              ? 'border-[#B8963E] ring-1 ring-[#B8963E] bg-[#FAF8F3]'
                              : 'border-[#E5E2DA] bg-[#FFFFFF] hover:border-[#B8963E]'
                          }`}
                        >
                          <div className="aspect-[4/3] w-full overflow-hidden bg-[#F6F4EF] relative">
                            <ResilientImage
                              src={STYLE_IMAGES[styleOpt.id] || EVENTICS_IMAGES.heroWeddingStage}
                              alt={styleOpt.label}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              fallbackTitle={styleOpt.label}
                            />
                            {active && (
                              <span className="absolute top-2.5 right-2.5 w-6 h-6 bg-[#B8963E] text-[#FFFFFF] flex items-center justify-center">
                                <Check className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                          <div className="p-4 flex-1">
                            <h4
                              className={`text-[#0A0A0A] mb-1 ${
                                isUrdu ? 'font-urdu text-lg' : 'font-editorial text-base font-medium'
                              }`}
                            >
                              {styleOpt.label}
                            </h4>
                            <p className={`text-xs text-[#6B6B6B] leading-relaxed ${isUrdu ? 'urdu-prose' : ''}`}>
                              {styleOpt.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 5 — CONTACT DETAILS */}
              {step === 5 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-4">
                    <h3
                      className={`text-[#0A0A0A] mb-4 ${
                        isUrdu
                          ? 'urdu-heading text-2xl'
                          : 'font-editorial text-2xl font-normal'
                      }`}
                    >
                      {t.planner.step5Title}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className={`block text-xs uppercase tracking-[0.14em] text-[#0A0A0A] mb-1.5 ${isUrdu ? 'font-urdu text-sm tracking-normal' : ''}`}>
                          {t.planner.fullNameLabel} *
                        </span>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            setErrorMsg('');
                          }}
                          placeholder={t.planner.fullNamePlaceholder}
                          className="w-full bg-[#FAF8F3] border border-[#E5E2DA] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#6B6B6B]/60 focus:border-[#B8963E] outline-none"
                        />
                      </label>

                      <label className="block">
                        <span className={`block text-xs uppercase tracking-[0.14em] text-[#0A0A0A] mb-1.5 ${isUrdu ? 'font-urdu text-sm tracking-normal' : ''}`}>
                          {t.planner.phoneLabel} *
                        </span>
                        <input
                          type="tel"
                          required
                          value={phoneNumber}
                          onChange={(e) => {
                            setPhoneNumber(e.target.value);
                            setErrorMsg('');
                          }}
                          placeholder={t.planner.phonePlaceholder}
                          className="w-full bg-[#FAF8F3] border border-[#E5E2DA] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#6B6B6B]/60 focus:border-[#B8963E] outline-none"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className={`block text-xs uppercase tracking-[0.14em] text-[#0A0A0A] mb-1.5 ${isUrdu ? 'font-urdu text-sm tracking-normal' : ''}`}>
                        {t.planner.cityLabel}
                      </span>
                      <input
                        type="text"
                        value={cityOrVenue}
                        onChange={(e) => setCityOrVenue(e.target.value)}
                        placeholder={t.planner.cityPlaceholder}
                        className="w-full bg-[#FAF8F3] border border-[#E5E2DA] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#6B6B6B]/60 focus:border-[#B8963E] outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className={`block text-xs uppercase tracking-[0.14em] text-[#0A0A0A] mb-1.5 ${isUrdu ? 'font-urdu text-sm tracking-normal' : ''}`}>
                        {t.planner.notesLabel}
                      </span>
                      <textarea
                        rows={3}
                        value={additionalNotes}
                        onChange={(e) => setAdditionalNotes(e.target.value)}
                        placeholder={t.planner.notesPlaceholder}
                        className="w-full bg-[#FAF8F3] border border-[#E5E2DA] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#6B6B6B]/60 focus:border-[#B8963E] outline-none resize-none"
                      />
                    </label>
                  </div>

                  {/* Summary Preview */}
                  <div className="lg:col-span-5 bg-[#FAF8F3] border border-[#E5E2DA] p-6 flex flex-col justify-between">
                    <div>
                      <h4
                        className={`text-xs uppercase tracking-[0.18em] text-[#B8963E] pb-3 border-b border-[#E5E2DA] mb-4 ${
                          isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-medium'
                        }`}
                      >
                        {t.planner.summaryTitle}
                      </h4>
                      <dl className="space-y-3 text-sm">
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#6B6B6B]">{t.planner.steps[0]}</dt>
                          <dd className="text-[#0A0A0A] font-medium text-end">{eventType || '—'}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#6B6B6B]">{t.planner.steps[1]}</dt>
                          <dd className="text-[#0A0A0A] font-medium tabular-nums text-end">
                            {eventDate || '—'}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#6B6B6B]">{t.planner.steps[2]}</dt>
                          <dd className="text-[#0A0A0A] font-medium tabular-nums text-end">
                            {guestCount || '—'}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#6B6B6B]">{t.planner.steps[3]}</dt>
                          <dd className="text-[#0A0A0A] font-medium text-end">
                            {eventStyle || '—'}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {eventDate && (
                      <button
                        type="button"
                        onClick={handleSaveICS}
                        className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t.planner.saveDateBtn}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Validation Banner */}
          {errorMsg && (
            <div
              role="alert"
              className="mt-6 flex items-center gap-2.5 border border-[#B8963E] bg-[#FAF8F3] px-4 py-3 text-sm text-[#0A0A0A]"
            >
              <AlertCircle className="w-4 h-4 text-[#B8963E] shrink-0" />
              <span className={isUrdu ? 'urdu-prose' : ''}>{errorMsg}</span>
            </div>
          )}

          {/* Footer Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className={`inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.14em] border transition-colors min-h-[44px] ${
                step === 1
                  ? 'border-[#E5E2DA] text-[#6B6B6B]/40 cursor-not-allowed'
                  : 'border-[#E5E2DA] text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer'
              }`}
            >
              {isUrdu ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              <span>{t.planner.prevBtn}</span>
            </button>

            {step < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-7 py-3 text-xs uppercase tracking-[0.15em] font-medium bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] transition-colors cursor-pointer min-h-[44px]"
              >
                <span>{t.planner.nextBtn}</span>
                {isUrdu ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>
            ) : (
              <a
                href={buildWhatsAppHref(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppSubmit}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-[13px] tracking-[0.15em] uppercase font-medium bg-[#B8963E] text-[#FFFFFF] hover:bg-[#D4B45C] hover:text-[#0A0A0A] transition-colors min-h-[44px]"
              >
                <span>{t.planner.submitBtn}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
