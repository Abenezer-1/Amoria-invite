-- ============================================================================
-- Migration 014: Fancy Couture & Gala Templates + New Effects
-- ============================================================================

INSERT INTO public.invitation_templates (name, description, template_key, default_theme_settings, is_active)
VALUES
  (
    'Pearl Silk Couture',
    'Haute-couture silk pearl backdrop with warm rose-gold flourishes, Bodoni display typography, and drifting golden butterflies.',
    'pearl-couture',
    '{"primaryColor":"#b67b67","secondaryColor":"#cfa568","backgroundColor":"#fffcf9","surfaceColor":"#ffffff","textColor":"#2d201c","fontCombination":"atelier-script","buttonStyle":"pill-gold","decorativeElements":"rose-botanical","backgroundEffect":"golden-butterflies"}'::jsonb,
    true
  ),
  (
    'Imperial Plum Velvet',
    'Opulent evening velvet palette illuminated by burnished champagne gold and dreamy aurora light.',
    'imperial-velvet',
    '{"primaryColor":"#e4be73","secondaryColor":"#b9699a","backgroundColor":"#170d17","surfaceColor":"#241424","textColor":"#fbf5ee","fontCombination":"ethiopian-royal","buttonStyle":"outlined-gold","decorativeElements":"celestial-gold","backgroundEffect":"aurora-glow"}'::jsonb,
    true
  ),
  (
    'Gatsby Gold Soirée',
    'Glamorous black-and-gold soirée aesthetic with high-fashion typography and sparkling celebratory bursts.',
    'birthday-gatsby',
    '{"primaryColor":"#eab308","secondaryColor":"#fde68a","backgroundColor":"#0d0d12","surfaceColor":"#171720","textColor":"#faf7ef","fontCombination":"atelier-script","buttonStyle":"outlined-gold","decorativeElements":"celestial-gold","backgroundEffect":"firework-sparks"}'::jsonb,
    true
  ),
  (
    'Royal Rose Celebration',
    'Radiant rose-petal pink and warm champagne gold designed for elegant, joyful birthday celebrations.',
    'birthday-royal-rose',
    '{"primaryColor":"#be185d","secondaryColor":"#d97706","backgroundColor":"#fff6f9","surfaceColor":"#ffffff","textColor":"#331523","fontCombination":"romantic-script","buttonStyle":"pill-gold","decorativeElements":"birthday-festive","backgroundEffect":"golden-butterflies"}'::jsonb,
    true
  )
ON CONFLICT (template_key) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  default_theme_settings = EXCLUDED.default_theme_settings,
  is_active = EXCLUDED.is_active;
