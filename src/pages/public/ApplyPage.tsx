import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Heart,
  Maximize2,
  PartyPopper,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  clientApplicationSchema,
  type ClientApplicationValues,
} from '@/schemas/weddingSchema';
import { submitClientApplication } from '@/services/applicationService';
import { isSupabaseConfigured } from '@/services/supabase/client';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { SupabaseConfigBanner } from '@/components/common/SupabaseConfigBanner';
import { DecorativeDivider } from '@/components/invitation/DecorativeOrnament';
import { COUNTRY_PHONE_OPTIONS, getCountryPhoneOption } from '@/utils/phone';
import type { EventType } from '@/types/wedding';

const inputCls =
  'w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/15 transition-all';
const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5';

export function ApplyPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [activePromo, setActivePromo] = useState<'invitation' | 'dashboard'>('invitation');
  const [lightboxPromo, setLightboxPromo] = useState<'invitation' | 'dashboard' | null>(null);

  useDocumentMeta({
    title: `${t.apply.pageTitle} — ${t.common.brandName}`,
    description: t.apply.pageSubtitle,
  });

  const {
    register,
    watch,
    setValue,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ClientApplicationValues>({
    resolver: zodResolver(clientApplicationSchema) as never,
    defaultValues: {
      event_type: 'wedding',
      celebrant_age: null,
      groom_name: '',
      groom_name_am: '',
      bride_name: '',
      bride_name_am: '',
      event_date: '',
      event_start_time: '10:00',
      venue_name: '',
      applicant_name: '',
      applicant_phone_country: '+251',
      applicant_phone: '',
      applicant_email: '',
      notes: '',
    },
  });

  const eventType = watch('event_type');
  const isBirthday = eventType === 'birthday';
  const isChristening = eventType === 'christening';
  const phoneCountry = watch('applicant_phone_country');
  const selectedCountry = getCountryPhoneOption(phoneCountry);

  const handleEventTypeSelect = (nextType: EventType) => {
    setValue('event_type', nextType, { shouldValidate: true });
    if (nextType === 'birthday') {
      setValue('bride_name', '');
      setValue('bride_name_am', '');
    } else {
      setValue('celebrant_age', null);
    }
  };

  const onSubmit = async (values: ClientApplicationValues) => {
    try {
      await submitClientApplication(values);
      setSubmitted(true);
      showToast(t.apply.submitSuccessTitle, 'success');
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Failed to submit application.',
        'error'
      );
    }
  };

  const handleReset = () => {
    reset();
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] text-stone-900">
      <header className="border-b border-stone-200/70 bg-white/85 backdrop-blur-md sticky top-0 z-30">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-700 text-white">
              <Heart className="h-4 w-4 fill-current" />
            </div>
            <span className="font-royal-display text-xl sm:text-2xl font-bold tracking-tight">
              {t.common.brandName}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher variant="admin" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 sm:px-6 py-10 sm:py-14 space-y-6">
        {!isSupabaseConfigured && <SupabaseConfigBanner />}

        {submitted ? (
          <div className="rounded-3xl border border-emerald-200 bg-white p-8 sm:p-10 text-center shadow-sm space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div className="space-y-3">
              <h1 className="font-royal-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-stone-900 via-amber-800 to-stone-900 bg-clip-text text-transparent">
                {t.apply.submitSuccessTitle}
              </h1>
              <DecorativeDivider
                variant="floral-gold"
                primaryColor="#b45309"
                secondaryColor="#d97706"
                className="py-1"
              />
              <p className="text-sm sm:text-base text-stone-600 max-w-lg mx-auto leading-relaxed">
                {t.apply.submitSuccessBody}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-xl bg-amber-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-amber-800 cursor-pointer"
              >
                {t.apply.submitAnother}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center space-y-3 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50/90 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-amber-900 shadow-2xs">
                <Sparkles className="h-3 w-3 text-amber-700" />
                {t.common.brandName}
              </span>
              <h1 className="font-royal-display text-3xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-stone-900 via-amber-800 to-stone-900 bg-clip-text text-transparent leading-tight">
                {t.apply.pageTitle}
              </h1>
              <DecorativeDivider
                variant="floral-gold"
                primaryColor="#b45309"
                secondaryColor="#d97706"
                className="py-1"
              />
              <p className="font-editorial-body text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
                {t.apply.pageSubtitle}
              </p>
            </div>

            {/* Interactive Promotional Showcase */}
            <section className="rounded-3xl border border-amber-200/80 bg-gradient-to-br from-white via-amber-50/40 to-stone-100/70 p-5 sm:p-7 shadow-sm space-y-5 overflow-hidden">
              <div className="text-center space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-900">
                  <Sparkles className="h-3 w-3" />
                  {t.apply.promoBadge}
                </span>
                <h2 className="font-royal-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
                  {t.apply.promoTitle}
                </h2>
                <div className="mx-auto h-0.5 w-16 rounded-full bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
                {(
                  [
                    {
                      key: 'invitation' as const,
                      src: '/images/promo-invitation.jpg',
                      title: t.apply.promoInviteTitle,
                      desc: t.apply.promoInviteDesc,
                    },
                    {
                      key: 'dashboard' as const,
                      src: '/images/promo-dashboard.jpg',
                      title: t.apply.promoDashboardTitle,
                      desc: t.apply.promoDashboardDesc,
                    },
                  ] as const
                ).map((item, idx) => {
                  const isActive = activePromo === item.key;
                  return (
                    <motion.div
                      key={item.key}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: idx * 0.1 }}
                      whileHover={{ y: -4 }}
                      onMouseEnter={() => setActivePromo(item.key)}
                      onClick={() => {
                        setActivePromo(item.key);
                        setLightboxPromo(item.key);
                      }}
                      className={`group relative flex flex-col items-center rounded-2xl border p-4 transition-all cursor-pointer ${
                        isActive
                          ? 'border-amber-500/80 bg-white shadow-md ring-2 ring-amber-500/15'
                          : 'border-stone-200/80 bg-white/85 hover:bg-white shadow-2xs'
                      }`}
                    >
                      <div className="relative w-44 sm:w-48 overflow-hidden rounded-[1.5rem] border-[5px] border-stone-900 bg-stone-900 shadow-lg">
                        <img
                          src={item.src}
                          alt={item.title}
                          className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-stone-900/75 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-xs opacity-90 group-hover:opacity-100">
                          <Maximize2 className="h-2.5 w-2.5" />
                          {t.apply.promoTapToZoom}
                        </span>
                      </div>
                      <div className="mt-3.5 text-center space-y-1">
                        <h3 className="font-royal-display text-base sm:text-lg font-bold text-stone-900">
                          {item.title}
                        </h3>
                        <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Event Type Selection */}
              <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-amber-200/80 bg-amber-50 text-amber-800">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <p className="font-royal-display text-lg font-bold text-stone-900">
                    {t.wizard.eventTypeLabel}
                  </p>
                </div>
                <div className="inline-flex flex-wrap rounded-xl border border-stone-200 bg-stone-50 p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => handleEventTypeSelect('wedding')}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      !isBirthday && !isChristening
                        ? 'bg-amber-700 text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <Heart className="h-3.5 w-3.5" />
                    <span>{t.wizard.eventTypeWedding}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEventTypeSelect('birthday')}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      isBirthday
                        ? 'bg-amber-700 text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <PartyPopper className="h-3.5 w-3.5" />
                    <span>{t.wizard.eventTypeBirthday}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEventTypeSelect('christening')}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      isChristening
                        ? 'bg-amber-700 text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t.wizard.eventTypeChristening}</span>
                  </button>
                </div>
              </div>

              {/* Essential Event Details */}
              <div className="rounded-2xl border border-stone-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-5">
                <div className="flex items-center gap-3 border-b border-amber-100 pb-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-200/80 bg-amber-50 text-amber-800">
                    <Calendar className="h-4 w-4" />
                  </span>
                  <h2 className="font-royal-display text-xl sm:text-2xl font-bold text-stone-900">
                    {t.apply.eventDetailsTitle}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>
                      {isBirthday
                        ? t.wizard.celebrantNameEn
                        : isChristening
                          ? t.wizard.babyNameEn
                          : t.wizard.groomNameEn} *
                    </label>
                    <input
                      type="text"
                      placeholder={
                        isBirthday ? 'Dawit Bekele' : isChristening ? 'Samuel Abebe' : 'Abebe Kebede'
                      }
                      {...register('groom_name')}
                      className={inputCls}
                    />
                    {errors.groom_name && (
                      <p className="mt-1 text-xs text-rose-600">{errors.groom_name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className={labelCls}>
                      {isBirthday
                        ? t.wizard.celebrantNameAm
                        : isChristening
                          ? t.wizard.babyNameAm
                          : t.wizard.groomNameAm} *
                    </label>
                    <input
                      type="text"
                      placeholder={
                        isBirthday ? 'ዳዊት በቀለ' : isChristening ? 'ሳሙኤል አበበ' : 'አበበ ከበደ'
                      }
                      {...register('groom_name_am')}
                      className={inputCls}
                    />
                    {errors.groom_name_am && (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.groom_name_am.message}
                      </p>
                    )}
                  </div>
                </div>

                {!isBirthday ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className={labelCls}>
                        {isChristening ? t.wizard.godfatherNameEn : `${t.wizard.brideNameEn} *`}
                      </label>
                      <input
                        type="text"
                        placeholder={isChristening ? 'Yohannes Tesfaye' : 'Almaz Tadesse'}
                        {...register('bride_name')}
                        className={inputCls}
                      />
                      {errors.bride_name && (
                        <p className="mt-1 text-xs text-rose-600">
                          {errors.bride_name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className={labelCls}>
                        {isChristening ? t.wizard.godfatherNameAm : `${t.wizard.brideNameAm} *`}
                      </label>
                      <input
                        type="text"
                        placeholder={isChristening ? 'ዮሐንስ ተስፋዬ' : 'አልማዝ ታደሰ'}
                        {...register('bride_name_am')}
                        className={inputCls}
                      />
                      {errors.bride_name_am && (
                        <p className="mt-1 text-xs text-rose-600">
                          {errors.bride_name_am.message}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="max-w-xs">
                    <label className={labelCls}>{t.wizard.celebrantAge}</label>
                    <input
                      type="number"
                      min={1}
                      max={150}
                      placeholder={t.wizard.celebrantAgePlaceholder}
                      {...register('celebrant_age')}
                      className={inputCls}
                    />
                    {errors.celebrant_age && (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.celebrant_age.message}
                      </p>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className={labelCls}>
                      {isBirthday
                        ? t.wizard.birthdayDate
                        : isChristening
                          ? t.wizard.christeningDate
                          : t.wizard.weddingDate} *
                    </label>
                    <input type="date" {...register('event_date')} className={inputCls} />
                    {errors.event_date && (
                      <p className="mt-1 text-xs text-rose-600">{errors.event_date.message}</p>
                    )}
                  </div>

                  <div>
                    <label className={labelCls}>{t.wizard.startTime} *</label>
                    <input
                      type="time"
                      {...register('event_start_time')}
                      className={inputCls}
                    />
                    {errors.event_start_time && (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.event_start_time.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={labelCls}>{t.apply.venueLabel}</label>
                    <input
                      type="text"
                      placeholder={t.apply.venuePlaceholder}
                      {...register('venue_name')}
                      className={inputCls}
                    />
                  </div>
                </div>
              </div>

              {/* Applicant Contact Details */}
              <div className="rounded-2xl border border-stone-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-5">
                <div className="flex items-center gap-3 border-b border-amber-100 pb-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-200/80 bg-amber-50 text-amber-800">
                    <User className="h-4 w-4" />
                  </span>
                  <h2 className="font-royal-display text-xl sm:text-2xl font-bold text-stone-900">
                    {t.apply.contactDetailsTitle}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>{t.apply.applicantNameLabel} *</label>
                    <input
                      type="text"
                      placeholder={t.apply.applicantNamePlaceholder}
                      {...register('applicant_name')}
                      className={inputCls}
                    />
                    {errors.applicant_name && (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.applicant_name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className={labelCls}>{t.apply.applicantPhoneLabel} *</label>
                    <div className="flex rounded-xl border border-stone-200 bg-white overflow-hidden focus-within:border-amber-600 focus-within:ring-2 focus-within:ring-amber-500/15 transition-all">
                      <select
                        aria-label="Country dial code"
                        {...register('applicant_phone_country')}
                        className="bg-stone-50 border-r border-stone-200 px-2.5 py-2.5 text-sm text-stone-900 outline-none cursor-pointer shrink-0"
                      >
                        {COUNTRY_PHONE_OPTIONS.map((country) => (
                          <option key={country.code} value={country.dialCode}>
                            {country.flag} {country.dialCode}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        inputMode="tel"
                        placeholder={selectedCountry.placeholder}
                        {...register('applicant_phone')}
                        className="w-full bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none"
                      />
                    </div>
                    {errors.applicant_phone && (
                      <p className="mt-1 text-xs text-rose-600">
                        {errors.applicant_phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className={labelCls}>{t.apply.applicantEmailLabel}</label>
                  <input
                    type="email"
                    placeholder={t.apply.applicantEmailPlaceholder}
                    {...register('applicant_email')}
                    className={inputCls}
                  />
                  {errors.applicant_email && (
                    <p className="mt-1 text-xs text-rose-600">
                      {errors.applicant_email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className={labelCls}>{t.apply.notesLabel}</label>
                  <textarea
                    rows={3}
                    placeholder={t.apply.notesPlaceholder}
                    {...register('notes')}
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting || !isSupabaseConfigured}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-700 px-7 py-3 text-sm font-semibold text-white shadow-md hover:bg-amber-800 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {isSubmitting ? t.apply.submittingButton : t.apply.submitButton}
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}
      </main>

      <AnimatePresence>
        {lightboxPromo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPromo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full rounded-3xl bg-white p-4 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLightboxPromo('invitation')}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      lightboxPromo === 'invitation'
                        ? 'bg-amber-700 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {t.apply.promoInviteTitle}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxPromo('dashboard')}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                      lightboxPromo === 'dashboard'
                        ? 'bg-amber-700 text-white'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    {t.apply.promoDashboardTitle}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxPromo(null)}
                  className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 cursor-pointer"
                  aria-label={t.common.close}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-900">
                <img
                  src={
                    lightboxPromo === 'invitation'
                      ? '/images/promo-invitation.jpg'
                      : '/images/promo-dashboard.jpg'
                  }
                  alt={
                    lightboxPromo === 'invitation'
                      ? t.apply.promoInviteTitle
                      : t.apply.promoDashboardTitle
                  }
                  className="w-full max-h-[72vh] object-contain mx-auto"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
