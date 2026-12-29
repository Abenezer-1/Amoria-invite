// Supabase Edge Function: notify-application
// Sends an email notification to abeni.seye@gmail.com when a client submits an application.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

interface ApplicationNotificationPayload {
  event_type: 'wedding' | 'birthday' | 'christening';
  celebrant_age?: number | null;
  groom_name: string;
  groom_name_am: string;
  bride_name?: string | null;
  bride_name_am?: string | null;
  event_date: string;
  event_start_time: string;
  venue_name?: string | null;
  applicant_name: string;
  applicant_phone: string;
  applicant_email?: string | null;
  notes?: string | null;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  const resendApiKey = Deno.env.get('RESEND_API_KEY');
  const recipientEmail = Deno.env.get('NOTIFY_EMAIL') || 'abeni.seye@gmail.com';
  const fromEmail = Deno.env.get('RESEND_FROM_EMAIL') || 'Amoria Invitations <onboarding@resend.dev>';

  if (!resendApiKey) {
    return new Response(
      JSON.stringify({ error: 'RESEND_API_KEY secret is not configured.' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }

  try {
    const body = (await req.json()) as ApplicationNotificationPayload;
    const isBirthday = body.event_type === 'birthday';
    const isChristening = body.event_type === 'christening';
    const eventLabel = isBirthday
      ? 'Birthday Invitation'
      : isChristening
        ? 'Christening (Christina) Invitation'
        : 'Wedding Invitation';

    const namesEn = isBirthday
      ? `${body.groom_name}${body.celebrant_age ? ` (Age ${body.celebrant_age})` : ''}`
      : isChristening
        ? `${body.groom_name}${body.bride_name ? ` (Godfather: ${body.bride_name})` : ''}`
        : `${body.groom_name} & ${body.bride_name || ''}`;

    const namesAm = isBirthday
      ? body.groom_name_am
      : isChristening
        ? `${body.groom_name_am}${body.bride_name_am ? ` (የክርስትና አባት፡ ${body.bride_name_am})` : ''}`
        : `${body.groom_name_am} እና ${body.bride_name_am || ''}`;

    const subject = `New ${eventLabel} Request: ${namesEn}`;

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #1c1917; background: #faf7f2; border: 1px solid #e7e5e4; border-radius: 16px;">
        <h2 style="margin: 0 0 8px; color: #b45309;">New ${escapeHtml(eventLabel)} Request</h2>
        <p style="margin: 0 0 20px; color: #57534e; font-size: 14px;">
          A client has submitted a new invitation request on Amoria.
        </p>

        <table style="width: 100%; border-collapse: collapse; background: #ffffff; border-radius: 12px; overflow: hidden; border: 1px solid #e7e5e4;">
          <tbody>
            <tr>
              <td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #f5f5f4; width: 38%;">Event Type</td>
              <td style="padding: 10px 14px; border-bottom: 1px solid #f5f5f4;">${escapeHtml(eventLabel)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #f5f5f4;">Names (EN)</td>
              <td style="padding: 10px 14px; border-bottom: 1px solid #f5f5f4;">${escapeHtml(namesEn)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #f5f5f4;">Names (AM)</td>
              <td style="padding: 10px 14px; border-bottom: 1px solid #f5f5f4;">${escapeHtml(namesAm)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #f5f5f4;">Event Date &amp; Time</td>
              <td style="padding: 10px 14px; border-bottom: 1px solid #f5f5f4;">${escapeHtml(body.event_date)} at ${escapeHtml(body.event_start_time)}</td>
            </tr>
            ${
              body.venue_name
                ? `<tr>
                    <td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #f5f5f4;">Venue / City</td>
                    <td style="padding: 10px 14px; border-bottom: 1px solid #f5f5f4;">${escapeHtml(body.venue_name)}</td>
                  </tr>`
                : ''
            }
            <tr>
              <td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #f5f5f4;">Applicant Name</td>
              <td style="padding: 10px 14px; border-bottom: 1px solid #f5f5f4;">${escapeHtml(body.applicant_name)}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #f5f5f4;">Phone</td>
              <td style="padding: 10px 14px; border-bottom: 1px solid #f5f5f4;">${escapeHtml(body.applicant_phone)}</td>
            </tr>
            ${
              body.applicant_email
                ? `<tr>
                    <td style="padding: 10px 14px; font-weight: 600; border-bottom: 1px solid #f5f5f4;">Email</td>
                    <td style="padding: 10px 14px; border-bottom: 1px solid #f5f5f4;">${escapeHtml(body.applicant_email)}</td>
                  </tr>`
                : ''
            }
            ${
              body.notes
                ? `<tr>
                    <td style="padding: 10px 14px; font-weight: 600;">Notes</td>
                    <td style="padding: 10px 14px;">${escapeHtml(body.notes)}</td>
                  </tr>`
                : ''
            }
          </tbody>
        </table>

        <div style="margin-top: 20px; text-align: center;">
          <a
            href="https://amoria-wedding.vercel.app/admin/applications"
            style="display: inline-block; background: #b45309; color: #ffffff; text-decoration: none; padding: 12px 22px; border-radius: 9999px; font-weight: 600; font-size: 14px;"
          >
            Review &amp; Create Invitation
          </a>
        </div>
      </div>
    `;

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        reply_to: body.applicant_email || undefined,
        subject,
        html,
      }),
    });

    if (!resendRes.ok) {
      const errBody = await resendRes.text();
      return new Response(
        JSON.stringify({ error: `Resend API error: ${errBody}` }),
        {
          status: 502,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const result = await resendRes.json();
    return new Response(JSON.stringify({ ok: true, id: result.id }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Unexpected error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
