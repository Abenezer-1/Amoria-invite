import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Heart,
  PartyPopper,
  Send,
  User,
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
import type { EventType } from '@/types/wedding';

const inputCls =
  'w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/15 transition-all';
const labelCls = 'block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5';

export function ApplyPage() {
  const { t } = useLanguage();
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);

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
      applicant_phone: '',
      applicant_email: '',
      notes: '',
    },
  });

  const eventType = watch('event_type');
  const isBirthday = eventType === 'birthday';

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
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-700 text-white">
              <Heart className="h-4 w-4 fill-current" />
            </div>
            <span className="font-royal-display text-xl sm:text-2xl font-bold tracking-tight">
              {t.common.brandName}
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher variant="admin" />
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.apply.backHome}</span>
            </Link>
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
            <div className="space-y-2">
              <h1 className="font-royal-display text-2xl sm:text-3xl font-bold text-stone-900">
                {t.apply.submitSuccessTitle}
              </h1>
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
              <Link
                to="/"
                className="rounded-xl border border-stone-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-stone-700 hover:bg-stone-50"
              >
                {t.apply.backHome}
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h1 className="font-royal-display text-3xl sm:text-4xl font-bold text-stone-900">
                {t.apply.pageTitle}
              </h1>
              <p className="text-sm sm:text-base text-stone-600 max-w-2xl mx-auto leading-relaxed">
                {t.apply.pageSubtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Event Type Selection */}
              <div className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-600">
                  {t.wizard.eventTypeLabel}
                </p>
                <div className="inline-flex rounded-xl border border-stone-200 bg-stone-50 p-1">
                  <button
                    type="button"
                    onClick={() => handleEventTypeSelect('wedding')}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      !isBirthday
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
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      isBirthday
                        ? 'bg-amber-700 text-white shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    <PartyPopper className="h-3.5 w-3.5" />
                    <span>{t.wizard.eventTypeBirthday}</span>
                  </button>
                </div>
              </div>

              {/* Essential Event Details */}
              <div className="rounded-2xl border border-stone-200/80 bg-white p-5 sm:p-6 shadow-2xs space-y-5">
                <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
                  <Calendar className="h-4 w-4 text-amber-700" />
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-700">
                    {t.apply.eventDetailsTitle}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>
                      {isBirthday ? t.wizard.celebrantNameEn : t.wizard.groomNameEn} *
                    </label>
                    <input
                      type="text"
                      placeholder={isBirthday ? 'Dawit Bekele' : 'Abebe Kebede'}
                      {...register('groom_name')}
                      className={inputCls}
                    />
                    {errors.groom_name && (
                      <p className="mt-1 text-xs text-rose-600">{errors.groom_name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className={labelCls}>
                      {isBirthday ? t.wizard.celebrantNameAm : t.wizard.groomNameAm} *
                    </label>
                    <input
                      type="text"
                      placeholder={isBirthday ? 'ዳዊት በቀለ' : 'አበበ ከበደ'}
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
                      <label className={labelCls}>{t.wizard.brideNameEn} *</label>
                      <input
                        type="text"
                        placeholder="Almaz Tadesse"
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
                      <label className={labelCls}>{t.wizard.brideNameAm} *</label>
                      <input
                        type="text"
                        placeholder="አልማዝ ታደሰ"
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
                      {isBirthday ? t.wizard.birthdayDate : t.wizard.weddingDate} *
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
                <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
                  <User className="h-4 w-4 text-amber-700" />
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-700">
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
                    <input
                      type="tel"
                      placeholder={t.apply.applicantPhonePlaceholder}
                      {...register('applicant_phone')}
                      className={inputCls}
                    />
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
    </div>
  );
}
