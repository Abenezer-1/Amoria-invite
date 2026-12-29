import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  ClipboardList,
  Edit3,
  Heart,
  Mail,
  MapPin,
  PartyPopper,
  Phone,
  PlusCircle,
  RefreshCw,
  Share2,
  Sparkles,
  Trash2,
  User,
  XCircle,
} from 'lucide-react';
import type { ApplicationStatus, InvitationApplication, Wedding } from '@/types/wedding';
import {
  createInvitationFromApplication,
  deleteClientApplication,
  listClientApplications,
  rejectClientApplication,
} from '@/services/applicationService';
import { getWeddingByIdForAdmin } from '@/services/weddingService';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import { AdminTableSkeleton } from '@/components/common/LoadingSkeleton';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { ShareModal } from '@/components/admin/ShareModal';
import { formatShortDate, formatTimeDisplay, formatWeddingDate } from '@/utils/date';

type FilterTab = 'all' | ApplicationStatus;

export function ApplicationsPage() {
  const { locale, t } = useLanguage();
  const { showToast } = useToast();

  const [applications, setApplications] = useState<InvitationApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterTab>('pending');
  const [creatingId, setCreatingId] = useState<string | null>(null);
  const [shareWedding, setShareWedding] = useState<Wedding | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<InvitationApplication | null>(null);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    try {
      const list = await listClientApplications();
      setApplications(list);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Unable to load applications.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const counts = useMemo(() => {
    return {
      all: applications.length,
      pending: applications.filter((a) => a.status === 'pending').length,
      created: applications.filter((a) => a.status === 'created').length,
      rejected: applications.filter((a) => a.status === 'rejected').length,
    };
  }, [applications]);

  const filtered = useMemo(() => {
    if (filter === 'all') return applications;
    return applications.filter((a) => a.status === filter);
  }, [applications, filter]);

  const handleCreateFromApplication = async (app: InvitationApplication) => {
    setCreatingId(app.id);
    try {
      const created = await createInvitationFromApplication(app);
      showToast(t.apply.createdSuccessToast, 'success');
      setShareWedding(created.wedding);
      await loadApplications();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Failed to create invitation.',
        'error'
      );
    } finally {
      setCreatingId(null);
    }
  };

  const handleReject = async (app: InvitationApplication) => {
    try {
      await rejectClientApplication(app.id);
      showToast(t.apply.rejectedToast, 'info');
      setApplications((prev) =>
        prev.map((item) => (item.id === app.id ? { ...item, status: 'rejected' } : item))
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to reject request.', 'error');
    }
  };

  const handleOpenShare = async (weddingId: string) => {
    try {
      const full = await getWeddingByIdForAdmin(weddingId);
      setShareWedding(full.wedding);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to load wedding links.', 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteClientApplication(deleteTarget.id);
      setApplications((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      showToast(t.apply.deletedToast, 'info');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to delete request.', 'error');
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-royal-display text-2xl sm:text-3xl font-bold text-stone-900">
            {t.apply.adminTitle}
          </h1>
          <p className="text-sm text-stone-500 mt-1">{t.apply.adminSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={loadApplications}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-50 cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>{t.common.refresh}</span>
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['pending', `${t.apply.filterPending} (${counts.pending})`],
            ['created', `${t.apply.filterCreated} (${counts.created})`],
            ['rejected', `${t.apply.filterRejected} (${counts.rejected})`],
            ['all', `${t.apply.filterAll} (${counts.all})`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              filter === key
                ? 'bg-stone-900 text-white'
                : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <AdminTableSkeleton />
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-stone-200/80 bg-white p-12 text-center shadow-2xs">
          <ClipboardList className="mx-auto h-10 w-10 text-stone-300 mb-3" />
          <p className="text-base font-semibold text-stone-800">{t.apply.emptyTitle}</p>
          <p className="text-sm text-stone-500 mt-1">{t.apply.emptyBody}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => {
            const isBirthday = app.event_type === 'birthday';
            const isChristening = app.event_type === 'christening';
            const isCreating = creatingId === app.id;
            const statusColor =
              app.status === 'created'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : app.status === 'rejected'
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-amber-50 text-amber-800 border-amber-200';
            const statusLabel =
              app.status === 'created'
                ? t.apply.statusCreated
                : app.status === 'rejected'
                  ? t.apply.statusRejected
                  : t.apply.statusPending;

            return (
              <div
                key={app.id}
                className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-2xs space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-stone-700">
                        {isBirthday ? (
                          <PartyPopper className="h-3 w-3 text-amber-700" />
                        ) : isChristening ? (
                          <Sparkles className="h-3 w-3 text-amber-700" />
                        ) : (
                          <Heart className="h-3 w-3 text-amber-700" />
                        )}
                        {isBirthday
                          ? t.wizard.eventTypeBirthday
                          : isChristening
                            ? t.wizard.eventTypeChristening
                            : t.wizard.eventTypeWedding}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusColor}`}
                      >
                        {statusLabel}
                      </span>
                      <span className="text-xs text-stone-400">
                        {t.apply.submittedOn}: {formatShortDate(app.created_at, locale)}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-stone-900">
                      {isBirthday
                        ? `${app.groom_name}${app.celebrant_age ? ` (${app.celebrant_age})` : ''}`
                        : isChristening
                          ? `${app.groom_name}${app.bride_name ? ` • ${app.bride_name}` : ''}`
                          : `${app.groom_name} & ${app.bride_name ?? ''}`}
                    </h3>
                    <p className="text-sm text-stone-600">
                      {isBirthday
                        ? app.groom_name_am
                        : isChristening
                          ? `${app.groom_name_am}${app.bride_name_am ? ` • ${app.bride_name_am}` : ''}`
                          : `${app.groom_name_am} እና ${app.bride_name_am ?? ''}`}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {app.status === 'pending' && (
                      <>
                        <button
                          type="button"
                          disabled={isCreating}
                          onClick={() => handleCreateFromApplication(app)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-700 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-800 disabled:opacity-50 cursor-pointer shadow-xs"
                        >
                          <PlusCircle className="h-3.5 w-3.5" />
                          <span>
                            {isCreating ? t.apply.creatingAction : t.apply.createAction}
                          </span>
                        </button>
                        <button
                          type="button"
                          disabled={isCreating}
                          onClick={() => handleReject(app)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5 text-rose-600" />
                          <span>{t.apply.rejectAction}</span>
                        </button>
                      </>
                    )}

                    {app.status === 'created' && app.created_wedding_id && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleOpenShare(app.created_wedding_id!)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer"
                        >
                          <Share2 className="h-3.5 w-3.5" />
                          <span>{t.apply.shareLinksAction}</span>
                        </button>
                        <Link
                          to={`/admin/weddings/${app.created_wedding_id}/edit`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>{t.apply.openEditorAction}</span>
                        </Link>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() => setDeleteTarget(app)}
                      className="rounded-xl border border-stone-200 p-2 text-stone-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      aria-label={t.common.delete}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl bg-stone-50/80 border border-stone-100 p-3.5 text-xs text-stone-700">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                    <span>
                      {formatWeddingDate(app.event_date, 'MMMM d, yyyy', 'Africa/Addis_Ababa', locale)}{' '}
                      • {formatTimeDisplay(app.event_start_time, locale)}
                    </span>
                  </div>

                  {app.venue_name && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                      <span className="truncate">{app.venue_name}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <User className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                      {app.applicant_name}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Phone className="h-3 w-3 text-stone-400" />
                      {app.applicant_phone}
                    </span>
                    {app.applicant_email && (
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3 w-3 text-stone-400" />
                        {app.applicant_email}
                      </span>
                    )}
                  </div>
                </div>

                {app.notes && (
                  <p className="text-xs text-stone-600 bg-amber-50/50 border border-amber-200/60 rounded-xl px-3.5 py-2.5">
                    <span className="font-semibold text-stone-800">{t.apply.notesHeading}: </span>
                    {app.notes}
                  </p>
                )}

                {app.status === 'created' && app.created_wedding && (
                  <div className="flex items-center gap-2 text-xs text-emerald-700 font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>/w/{app.created_wedding.slug}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <ShareModal
        wedding={shareWedding}
        onClose={() => setShareWedding(null)}
        onWeddingUpdated={(updated) => setShareWedding(updated)}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={t.apply.deleteConfirmTitle}
        description={t.apply.deleteConfirmDesc}
        confirmLabel={t.common.delete}
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
