import { supabase, assertSupabaseConfigured } from '@/services/supabase/client';
import type { ClientApplicationValues, WeddingFormValues } from '@/schemas/weddingSchema';
import type {
  EventType,
  FullWeddingInvitation,
  InvitationApplication,
} from '@/types/wedding';
import { createWedding } from '@/services/weddingService';
import { generateWeddingSlug } from '@/utils/slug';
import { getDefaultTemplateForEventType, THEME_PRESETS } from '@/utils/themes';
import { validateCountryPhone } from '@/utils/phone';

export async function submitClientApplication(
  values: ClientApplicationValues
): Promise<void> {
  assertSupabaseConfigured();

  const isBirthday = values.event_type === 'birthday';
  const phoneCheck = validateCountryPhone(
    values.applicant_phone_country,
    values.applicant_phone
  );
  const formattedPhone = phoneCheck.valid
    ? phoneCheck.e164
    : `${values.applicant_phone_country}${values.applicant_phone.trim()}`;

  const payload = {
    event_type: values.event_type,
    celebrant_age: isBirthday ? values.celebrant_age ?? null : null,
    groom_name: values.groom_name.trim(),
    groom_name_am: values.groom_name_am.trim(),
    bride_name: isBirthday ? null : values.bride_name?.trim() || null,
    bride_name_am: isBirthday ? null : values.bride_name_am?.trim() || null,
    event_date: values.event_date,
    event_start_time: values.event_start_time || '10:00',
    venue_name: values.venue_name?.trim() || null,
    applicant_name: values.applicant_name.trim(),
    applicant_phone: formattedPhone,
    applicant_email: values.applicant_email?.trim() || null,
    notes: values.notes?.trim() || null,
  };

  const { error } = await supabase.from('invitation_applications').insert({
    ...payload,
    status: 'pending',
    created_wedding_id: null,
  });

  if (error) {
    throw new Error(`Unable to submit application: ${error.message}`);
  }

  // Send email notification via Supabase Edge Function (non-blocking if not yet deployed)
  try {
    const { error: notifyError } = await supabase.functions.invoke('notify-application', {
      body: payload,
    });
    if (notifyError) {
      console.warn('Email notification returned error:', notifyError);
    }
  } catch (notifyErr) {
    console.warn('Email notification failed:', notifyErr);
  }
}

export async function listClientApplications(): Promise<InvitationApplication[]> {
  assertSupabaseConfigured();

  const { data, error } = await supabase
    .from('invitation_applications')
    .select(
      `
      *,
      created_wedding:weddings!created_wedding_id (
        id,
        slug,
        host_dashboard_token,
        status,
        event_type,
        groom_name,
        bride_name,
        groom_name_am,
        bride_name_am,
        wedding_title,
        wedding_date
      )
    `
    )
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Unable to load applications: ${error.message}`);
  }

  return (data ?? []) as InvitationApplication[];
}

export const APPLICATIONS_UPDATED_EVENT = 'amoria:applications-updated';

function notifyApplicationsUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(APPLICATIONS_UPDATED_EVENT));
  }
}

export async function getPendingApplicationsCount(): Promise<number> {
  assertSupabaseConfigured();

  const { count, error } = await supabase
    .from('invitation_applications')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'pending');

  if (error) {
    return 0;
  }

  return count ?? 0;
}

export async function rejectClientApplication(applicationId: string): Promise<void> {
  assertSupabaseConfigured();

  const { error } = await supabase
    .from('invitation_applications')
    .update({ status: 'rejected', updated_at: new Date().toISOString() })
    .eq('id', applicationId);

  if (error) {
    throw new Error(`Failed to reject application: ${error.message}`);
  }
  notifyApplicationsUpdated();
}

export async function deleteClientApplication(applicationId: string): Promise<void> {
  assertSupabaseConfigured();

  const { error } = await supabase
    .from('invitation_applications')
    .delete()
    .eq('id', applicationId);

  if (error) {
    throw new Error(`Failed to delete application: ${error.message}`);
  }
  notifyApplicationsUpdated();
}

export async function createInvitationFromApplication(
  application: InvitationApplication
): Promise<FullWeddingInvitation> {
  assertSupabaseConfigured();

  const eventType: EventType =
    application.event_type === 'birthday'
      ? 'birthday'
      : application.event_type === 'christening'
        ? 'christening'
        : 'wedding';
  const isBirthday = eventType === 'birthday';
  const isChristening = eventType === 'christening';
  const templateKey = getDefaultTemplateForEventType(eventType);
  const themePreset = THEME_PRESETS[templateKey];

  const slug = generateWeddingSlug(
    application.groom_name,
    application.bride_name ?? '',
    eventType,
    application.celebrant_age
  );

  const formValues: WeddingFormValues = {
    event_type: eventType,
    celebrant_age: isBirthday ? application.celebrant_age : null,
    groom_name: application.groom_name,
    bride_name: isBirthday ? '' : application.bride_name ?? '',
    groom_name_am: application.groom_name_am,
    bride_name_am: isBirthday ? '' : application.bride_name_am ?? '',
    groom_description: '',
    bride_description: '',
    wedding_title: isBirthday
      ? 'የልደት በዓል ጥሪ'
      : isChristening
        ? 'የክርስትና ጥሪ'
        : 'የሰርግ ጥሪ',
    intro_message: isBirthday
      ? 'የልደት በዓላችንን ከቤተሰቦቻችንና ከወዳጆቻችን ጋር በደስታ እንዲያከብሩ ተጋብዘዋል።'
      : isChristening
        ? 'የልጃችንን የክርስትና በዓል እና የመንፈሳዊ አባት ምደባ ስነ-ስርዓት ከቤተሰቦቻችን ጋር አብረውን እንዲያከብሩ በደስታ ጋብዘንዎታል።'
        : 'የአዲስ ሕይወታችንን ጅማሬ ከቤተሰቦቻችን ጋር በመሆን አብረውን እንዲያከብሩ በደስታ ጋብዘንዎታል።',
    family_names: '',
    love_story: '',
    invitation_message: isBirthday
      ? 'በዚህ ልዩ የልደት በዓል ቀን አብረውን ሆነው ደስታችንን እንዲጋሩ በአክብሮት ጋብዘንዎታል።'
      : isChristening
        ? 'በዚህ የተቀደሰ የክርስትና ቀን መገኘትዎና ጸሎትዎ ለልጃችን እና ለቤተሰባችን ታላቅ በረከት እና ደስታ ነው።'
        : 'በዚህ የተቀደሰ የሰርጋችን ቀን መገኘትዎ ለእኛ ታላቅ ክብር እና ደስታ ነው።',
    quote_text: '',
    quote_author: '',
    closing_message: isBirthday
      ? 'በዚህ አስደሳች ቀን አብረን ለማክበር በጉጉት እንጠብቅዎታለን።'
      : isChristening
        ? 'በዚህ የተባረከ የክርስትና ቀን አብረን ለማክበር በጉጉት እንጠብቅዎታለን።'
        : 'በዚህ ታላቅ ቀን አብረን ለማክበር በጉጉት እንጠብቅዎታለን።',
    thank_you_message: 'በምስጋና እና በፍቅር',
    wedding_date: application.event_date,
    wedding_start_time: application.event_start_time?.slice(0, 5) || '10:00',
    reception_time: '',
    timezone: 'Africa/Addis_Ababa',
    date_format: 'MMMM d, yyyy',
    events: application.venue_name
      ? [
          {
            event_name: isBirthday
              ? 'Birthday Celebration'
              : isChristening
                ? 'Christening Ceremony'
                : 'Wedding Ceremony',
            venue_name: application.venue_name,
            address: application.venue_name,
            google_maps_url: '',
            latitude: null,
            longitude: null,
            event_date: application.event_date,
            event_time: application.event_start_time?.slice(0, 5) || '10:00',
            display_order: 0,
          },
        ]
      : [],
    cover_image_url: '',
    photos: [],
    music_enabled: false,
    music_title: isBirthday
      ? 'Birthday Soundtrack'
      : isChristening
        ? 'Christening Hymn'
        : 'Wedding Soundtrack',
    music_url: '',
    music_storage_path: null,
    music_volume: 0.6,
    music_loop: true,
    template_key: templateKey,
    theme_settings: { ...themePreset.defaults },
    slug,
    countdown_enabled: true,
    gallery_enabled: true,
    rsvp_enabled: true,
    map_enabled: true,
    status: 'published',
    expires_at: '',
    seo_title: '',
    seo_description: '',
    social_image_url: '',
  };

  const created = await createWedding(formValues);

  const { error: updateErr } = await supabase
    .from('invitation_applications')
    .update({
      status: 'created',
      created_wedding_id: created.wedding.id,
      updated_at: new Date().toISOString(),
    })
    .eq('id', application.id);

  if (updateErr) {
    throw new Error(
      `Invitation created, but failed to update request status: ${updateErr.message}`
    );
  }

  notifyApplicationsUpdated();

  return created;
}
