-- ============================================================================
-- Migration 013: Client Application Requests for Event Invitations
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.invitation_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type TEXT NOT NULL DEFAULT 'wedding' CHECK (event_type IN ('wedding', 'birthday')),
  celebrant_age INTEGER CHECK (celebrant_age IS NULL OR (celebrant_age >= 1 AND celebrant_age <= 150)),
  groom_name TEXT NOT NULL,
  groom_name_am TEXT NOT NULL,
  bride_name TEXT,
  bride_name_am TEXT,
  event_date DATE NOT NULL,
  event_start_time TIME NOT NULL DEFAULT '10:00',
  venue_name TEXT,
  applicant_name TEXT NOT NULL,
  applicant_phone TEXT NOT NULL,
  applicant_email TEXT,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'created', 'rejected')),
  created_wedding_id UUID REFERENCES public.weddings(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_invitation_applications_status_created
  ON public.invitation_applications (status, created_at DESC);

ALTER TABLE public.invitation_applications ENABLE ROW LEVEL SECURITY;

-- Public clients can submit new pending applications without signing in
DROP POLICY IF EXISTS "Public can submit invitation applications" ON public.invitation_applications;
CREATE POLICY "Public can submit invitation applications"
  ON public.invitation_applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'pending'
    AND created_wedding_id IS NULL
  );

-- Authenticated admins can view, update, and delete applications
DROP POLICY IF EXISTS "Admins can view invitation applications" ON public.invitation_applications;
CREATE POLICY "Admins can view invitation applications"
  ON public.invitation_applications
  FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "Admins can update invitation applications" ON public.invitation_applications;
CREATE POLICY "Admins can update invitation applications"
  ON public.invitation_applications
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can delete invitation applications" ON public.invitation_applications;
CREATE POLICY "Admins can delete invitation applications"
  ON public.invitation_applications
  FOR DELETE
  TO authenticated
  USING (true);
