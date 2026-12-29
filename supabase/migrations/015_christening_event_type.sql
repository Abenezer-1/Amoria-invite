-- ============================================================================
-- Migration 015: Add Christening (Christina / ክርስትና) Event Type & Templates
-- ============================================================================

-- 1. Expand event_type CHECK constraints on weddings and invitation_applications
ALTER TABLE public.weddings
  DROP CONSTRAINT IF EXISTS weddings_event_type_chk,
  DROP CONSTRAINT IF EXISTS weddings_event_type_check;

ALTER TABLE public.weddings
  ADD CONSTRAINT weddings_event_type_chk
  CHECK (event_type IN ('wedding', 'birthday', 'christening'));

ALTER TABLE public.invitation_applications
  DROP CONSTRAINT IF EXISTS invitation_applications_event_type_check;

ALTER TABLE public.invitation_applications
  ADD CONSTRAINT invitation_applications_event_type_check
  CHECK (event_type IN ('wedding', 'birthday', 'christening'));

-- 2. Seed Christening templates
INSERT INTO public.invitation_templates (name, description, template_key, default_theme_settings, is_active)
VALUES
  (
    'Habesha Cross & Gold',
    'Sacred Ethiopian ivory, ceremonial crimson & burnished gold crafted for Christening (ክርስትና) and spiritual father celebrations.',
    'christening-habesha',
    '{"primaryColor":"#b5892e","secondaryColor":"#8c2d2d","backgroundColor":"#fcfaf4","surfaceColor":"#ffffff","textColor":"#261b12","fontCombination":"ethiopian-royal","buttonStyle":"pill-gold","decorativeElements":"christian-cross","backgroundEffect":"champagne-shimmer","openingEffect":"sacred-cross"}'::jsonb,
    true
  ),
  (
    'Heavenly Sky & Pearl',
    'Soft celestial sky-ivory, gentle sapphire blue, and antique gold light for baby Christening invitations.',
    'christening-heavenly',
    '{"primaryColor":"#3b6ea5","secondaryColor":"#c4a35a","backgroundColor":"#f5f9ff","surfaceColor":"#ffffff","textColor":"#172536","fontCombination":"royal-serif","buttonStyle":"soft-rounded","decorativeElements":"christian-cross","backgroundEffect":"aurora-glow","openingEffect":"sacred-cross"}'::jsonb,
    true
  ),
  (
    'Sacred Olive & Linen',
    'Warm natural linen, blessed olive sage, and delicate golden butterflies for daytime Christening gatherings.',
    'christening-blessing',
    '{"primaryColor":"#4a6b53","secondaryColor":"#b8893a","backgroundColor":"#f9f7f2","surfaceColor":"#ffffff","textColor":"#1f2b22","fontCombination":"atelier-script","buttonStyle":"soft-rounded","decorativeElements":"olive-wreath","backgroundEffect":"golden-butterflies","openingEffect":"butterfly-swarm"}'::jsonb,
    true
  )
ON CONFLICT (template_key) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  default_theme_settings = EXCLUDED.default_theme_settings,
  is_active = EXCLUDED.is_active;

-- 3. Update update_host_invitation_content RPC to support 'christening'
CREATE OR REPLACE FUNCTION public.update_host_invitation_content(
  p_token UUID,
  p_payload JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_wedding_id UUID;
  v_event_type TEXT;
  v_clean_music_url TEXT;
  v_clean_music_title TEXT;
  v_safe_volume NUMERIC(3, 2);
  v_event JSONB;
  v_photo JSONB;
  v_idx INTEGER;
BEGIN
  IF p_token IS NULL THEN
    RAISE EXCEPTION 'Invalid host dashboard token.';
  END IF;

  SELECT w.id
  INTO v_wedding_id
  FROM public.weddings w
  WHERE w.host_dashboard_token = p_token
    AND w.status = 'published'
    AND (w.expires_at IS NULL OR w.expires_at > now())
  LIMIT 1;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Invitation not found or not published.';
  END IF;

  v_event_type := CASE
    WHEN (p_payload->>'event_type') = 'birthday' THEN 'birthday'
    WHEN (p_payload->>'event_type') = 'christening' THEN 'christening'
    ELSE 'wedding'
  END;

  v_clean_music_url := NULLIF(trim(COALESCE(p_payload->>'music_url', '')), '');
  IF v_clean_music_url IS NOT NULL AND v_clean_music_url !~* '^https?://' THEN
    RAISE EXCEPTION 'Audio URL must start with http:// or https://';
  END IF;

  v_clean_music_title := COALESCE(
    NULLIF(trim(COALESCE(p_payload->>'music_title', '')), ''),
    'Background Music'
  );
  v_safe_volume := LEAST(
    1.0,
    GREATEST(0.0, COALESCE((p_payload->>'music_volume')::NUMERIC, 0.6))
  );

  UPDATE public.weddings
  SET
    event_type = v_event_type,
    celebrant_age = CASE
      WHEN v_event_type = 'birthday' AND NULLIF(trim(COALESCE(p_payload->>'celebrant_age', '')), '') IS NOT NULL
        THEN (p_payload->>'celebrant_age')::INTEGER
      ELSE NULL
    END,
    groom_name = COALESCE(NULLIF(trim(COALESCE(p_payload->>'groom_name', '')), ''), groom_name),
    bride_name = CASE
      WHEN v_event_type = 'birthday' THEN NULL
      ELSE NULLIF(trim(COALESCE(p_payload->>'bride_name', '')), '')
    END,
    groom_name_am = NULLIF(trim(COALESCE(p_payload->>'groom_name_am', '')), ''),
    bride_name_am = CASE
      WHEN v_event_type = 'birthday' THEN NULL
      ELSE NULLIF(trim(COALESCE(p_payload->>'bride_name_am', '')), '')
    END,
    groom_description = NULLIF(trim(COALESCE(p_payload->>'groom_description', '')), ''),
    bride_description = NULLIF(trim(COALESCE(p_payload->>'bride_description', '')), ''),
    wedding_title = COALESCE(NULLIF(trim(COALESCE(p_payload->>'wedding_title', '')), ''), wedding_title),
    intro_message = NULLIF(trim(COALESCE(p_payload->>'intro_message', '')), ''),
    family_names = NULLIF(trim(COALESCE(p_payload->>'family_names', '')), ''),
    love_story = NULLIF(trim(COALESCE(p_payload->>'love_story', '')), ''),
    invitation_message = COALESCE(NULLIF(trim(COALESCE(p_payload->>'invitation_message', '')), ''), invitation_message),
    quote_text = NULLIF(trim(COALESCE(p_payload->>'quote_text', '')), ''),
    quote_author = NULLIF(trim(COALESCE(p_payload->>'quote_author', '')), ''),
    closing_message = NULLIF(trim(COALESCE(p_payload->>'closing_message', '')), ''),
    thank_you_message = NULLIF(trim(COALESCE(p_payload->>'thank_you_message', '')), ''),
    wedding_date = COALESCE(NULLIF(trim(COALESCE(p_payload->>'wedding_date', '')), '')::DATE, wedding_date),
    wedding_start_time = COALESCE(NULLIF(trim(COALESCE(p_payload->>'wedding_start_time', '')), '')::TIME, wedding_start_time),
    reception_time = CASE
      WHEN NULLIF(trim(COALESCE(p_payload->>'reception_time', '')), '') IS NOT NULL
        THEN (p_payload->>'reception_time')::TIME
      ELSE NULL
    END,
    timezone = COALESCE(NULLIF(trim(COALESCE(p_payload->>'timezone', '')), ''), timezone),
    date_format = COALESCE(NULLIF(trim(COALESCE(p_payload->>'date_format', '')), ''), date_format),
    cover_image_url = NULLIF(trim(COALESCE(p_payload->>'cover_image_url', '')), ''),
    music_url = v_clean_music_url,
    music_enabled = COALESCE((p_payload->>'music_enabled')::BOOLEAN, music_enabled),
    music_volume = v_safe_volume,
    music_loop = COALESCE((p_payload->>'music_loop')::BOOLEAN, music_loop),
    countdown_enabled = COALESCE((p_payload->>'countdown_enabled')::BOOLEAN, countdown_enabled),
    gallery_enabled = COALESCE((p_payload->>'gallery_enabled')::BOOLEAN, gallery_enabled),
    rsvp_enabled = COALESCE((p_payload->>'rsvp_enabled')::BOOLEAN, rsvp_enabled),
    map_enabled = COALESCE((p_payload->>'map_enabled')::BOOLEAN, map_enabled),
    template_key = COALESCE(NULLIF(trim(COALESCE(p_payload->>'template_key', '')), ''), template_key),
    theme_settings = COALESCE(p_payload->'theme_settings', theme_settings),
    updated_at = now()
  WHERE id = v_wedding_id;

  -- Replace events
  IF jsonb_typeof(p_payload->'events') = 'array' THEN
    DELETE FROM public.wedding_events WHERE wedding_id = v_wedding_id;
    v_idx := 0;
    FOR v_event IN SELECT value FROM jsonb_array_elements(p_payload->'events')
    LOOP
      INSERT INTO public.wedding_events (
        wedding_id,
        event_name,
        venue_name,
        address,
        google_maps_url,
        latitude,
        longitude,
        event_date,
        event_time,
        display_order
      ) VALUES (
        v_wedding_id,
        COALESCE(v_event->>'event_name', ''),
        COALESCE(v_event->>'venue_name', ''),
        COALESCE(v_event->>'address', ''),
        NULLIF(trim(COALESCE(v_event->>'google_maps_url', '')), ''),
        CASE
          WHEN NULLIF(trim(COALESCE(v_event->>'latitude', '')), '') IS NOT NULL
            THEN (v_event->>'latitude')::DOUBLE PRECISION
          ELSE NULL
        END,
        CASE
          WHEN NULLIF(trim(COALESCE(v_event->>'longitude', '')), '') IS NOT NULL
            THEN (v_event->>'longitude')::DOUBLE PRECISION
          ELSE NULL
        END,
        (v_event->>'event_date')::DATE,
        (v_event->>'event_time')::TIME,
        COALESCE((v_event->>'display_order')::INTEGER, v_idx)
      );
      v_idx := v_idx + 1;
    END LOOP;
  END IF;

  -- Replace photos
  IF jsonb_typeof(p_payload->'photos') = 'array' THEN
    DELETE FROM public.wedding_photos WHERE wedding_id = v_wedding_id;
    v_idx := 0;
    FOR v_photo IN SELECT value FROM jsonb_array_elements(p_payload->'photos')
    LOOP
      INSERT INTO public.wedding_photos (
        wedding_id,
        image_url,
        storage_path,
        caption,
        category,
        display_order,
        is_featured
      ) VALUES (
        v_wedding_id,
        COALESCE(v_photo->>'image_url', ''),
        NULLIF(trim(COALESCE(v_photo->>'storage_path', '')), ''),
        NULLIF(trim(COALESCE(v_photo->>'caption', '')), ''),
        COALESCE(NULLIF(trim(COALESCE(v_photo->>'category', '')), ''), 'gallery'),
        COALESCE((v_photo->>'display_order')::INTEGER, v_idx),
        COALESCE((v_photo->>'is_featured')::BOOLEAN, false)
      );
      v_idx := v_idx + 1;
    END LOOP;
  END IF;

  -- Replace music track
  DELETE FROM public.wedding_music WHERE wedding_id = v_wedding_id;
  IF v_clean_music_url IS NOT NULL THEN
    INSERT INTO public.wedding_music (
      wedding_id,
      title,
      audio_url,
      storage_path,
      is_active,
      loop_enabled,
      volume
    ) VALUES (
      v_wedding_id,
      v_clean_music_title,
      v_clean_music_url,
      NULLIF(trim(COALESCE(p_payload->>'music_storage_path', '')), ''),
      COALESCE((p_payload->>'music_enabled')::BOOLEAN, false),
      COALESCE((p_payload->>'music_loop')::BOOLEAN, true),
      v_safe_volume
    );
  END IF;

  RETURN public.get_host_dashboard_by_token(p_token);
END;
$$;
