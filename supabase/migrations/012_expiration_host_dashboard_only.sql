-- ============================================================================
-- Migration 012: Scope Expiration Date (expires_at) to Invitor Dashboard Only
-- Public invitation links remain active as long as status = 'published'.
-- Host dashboard (/host/:token) and host uploads/edits continue to expire at expires_at.
-- ============================================================================

-- 1. Public helper: only require status = 'published' (ignore expires_at)
CREATE OR REPLACE FUNCTION public.is_wedding_published_and_active(p_wedding_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.weddings w
    WHERE w.id = p_wedding_id
      AND w.status = 'published'
  );
$$;

-- 2. Public SELECT policy on weddings: only require status = 'published'
DROP POLICY IF EXISTS "Public can view published non-expired weddings" ON public.weddings;
CREATE POLICY "Public can view published non-expired weddings"
  ON public.weddings
  FOR SELECT
  TO anon, authenticated
  USING (status = 'published');

-- 3. Public INSERT policy on wedding_rsvps: only require status = 'published' and rsvp_enabled = true
DROP POLICY IF EXISTS "Public can submit RSVP when enabled on published wedding" ON public.wedding_rsvps;
CREATE POLICY "Public can submit RSVP when enabled on published wedding"
  ON public.wedding_rsvps
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.weddings w
      WHERE w.id = wedding_id
        AND w.status = 'published'
        AND w.rsvp_enabled = true
    )
  );
