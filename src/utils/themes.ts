import type {
  BackgroundEffect,
  ButtonStyle,
  DecorativeElement,
  EventType,
  FontCombination,
  OpeningEffect,
  TemplateKey,
  ThemeSettings,
} from '@/types/wedding';

export interface ThemePresetDefinition {
  key: TemplateKey;
  category: EventType;
  name: string;
  tagline: string;
  description: string;
  defaults: ThemeSettings;
  previewGradient: string;
}

export const THEME_PRESETS: Record<TemplateKey, ThemePresetDefinition> = {
  'classic-royal': {
    key: 'classic-royal',
    category: 'wedding',
    name: 'Classic Royal Wedding',
    tagline: 'Cream, brushed gold & heirloom elegance',
    description:
      'Cream and brushed gold palette with timeless serif typography, ornamental frames, and delicate floral flourishes.',
    previewGradient: 'linear-gradient(135deg, #fdf9f1 0%, #f5e6c8 100%)',
    defaults: {
      primaryColor: '#b8893a',
      secondaryColor: '#7c5a27',
      backgroundColor: '#fdf9f1',
      surfaceColor: '#ffffff',
      textColor: '#2c2218',
      fontCombination: 'royal-serif',
      buttonStyle: 'pill-gold',
      decorativeElements: 'floral-gold',
      backgroundEffect: 'champagne-shimmer',
    },
  },
  'modern-minimalist': {
    key: 'modern-minimalist',
    category: 'wedding',
    name: 'Modern Minimalist',
    tagline: 'Warm alabaster, clean lines & editorial poise',
    description:
      'White and warm beige tones with crisp architectural typography, generous whitespace, and photography-first layout.',
    previewGradient: 'linear-gradient(135deg, #faf8f5 0%, #ebe5dc 100%)',
    defaults: {
      primaryColor: '#2f2a25',
      secondaryColor: '#8b7d6b',
      backgroundColor: '#faf8f5',
      surfaceColor: '#ffffff',
      textColor: '#1d1b18',
      fontCombination: 'editorial-sans',
      buttonStyle: 'sharp-minimal',
      decorativeElements: 'minimal-lines',
      backgroundEffect: 'none',
    },
  },
  'romantic-floral': {
    key: 'romantic-floral',
    category: 'wedding',
    name: 'Romantic Floral',
    tagline: 'Blush rose, ivory & botanical grace',
    description:
      'Soft blush pink and ivory hues accented with botanical rose illustrations and lyrical calligraphy.',
    previewGradient: 'linear-gradient(135deg, #fff9fa 0%, #f9e4e8 100%)',
    defaults: {
      primaryColor: '#b56372',
      secondaryColor: '#7e8f76',
      backgroundColor: '#fff9fa',
      surfaceColor: '#ffffff',
      textColor: '#3a2429',
      fontCombination: 'romantic-script',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'rose-botanical',
      backgroundEffect: 'floating-petals',
    },
  },
  'luxury-dark': {
    key: 'luxury-dark',
    category: 'wedding',
    name: 'Luxury Dark',
    tagline: 'Deep burgundy, obsidian & champagne gold',
    description:
      'Velvety burgundy and obsidian dark backdrop illuminated by luminous gold typography and cinematic contrast.',
    previewGradient: 'linear-gradient(135deg, #120d10 0%, #3b1721 100%)',
    defaults: {
      primaryColor: '#d4af37',
      secondaryColor: '#8f3443',
      backgroundColor: '#120d10',
      surfaceColor: '#1d1419',
      textColor: '#f6efe4',
      fontCombination: 'cinematic-serif',
      buttonStyle: 'outlined-gold',
      decorativeElements: 'celestial-gold',
      backgroundEffect: 'champagne-shimmer',
    },
  },
  'habesha-gold': {
    key: 'habesha-gold',
    category: 'wedding',
    name: 'Habesha Heritage',
    tagline: 'Woven ivory, ceremonial crimson & burnished gold',
    description:
      'Inspired by traditional Ethiopian Shemma weave and geometric Tilet motifs with warm gold and crimson accents.',
    previewGradient: 'linear-gradient(135deg, #fcf8ef 0%, #f1dfb8 65%, #e7c998 100%)',
    defaults: {
      primaryColor: '#a67c2e',
      secondaryColor: '#8c2d2d',
      backgroundColor: '#fcf8ef',
      surfaceColor: '#ffffff',
      textColor: '#261b12',
      fontCombination: 'royal-serif',
      buttonStyle: 'pill-gold',
      decorativeElements: 'habesha-tilet',
      backgroundEffect: 'falling-gold-flakes',
    },
  },
  'emerald-garden': {
    key: 'emerald-garden',
    category: 'wedding',
    name: 'Emerald Botanical',
    tagline: 'Forest emerald, misty sage & antique brass',
    description:
      'Lush garden-estate palette pairing deep emerald and soft sage ivory with delicate olive-branch flourishes.',
    previewGradient: 'linear-gradient(135deg, #f4f8f5 0%, #d5e8dc 100%)',
    defaults: {
      primaryColor: '#1f5c48',
      secondaryColor: '#b08a49',
      backgroundColor: '#f4f8f5',
      surfaceColor: '#ffffff',
      textColor: '#14261f',
      fontCombination: 'romantic-script',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'olive-wreath',
      backgroundEffect: 'floating-petals',
    },
  },
  'midnight-sapphire': {
    key: 'midnight-sapphire',
    category: 'wedding',
    name: 'Midnight Sapphire',
    tagline: 'Royal navy, sapphire mist & moonlight gold',
    description:
      'Dramatic evening gala aesthetic featuring deep midnight navy velvet, celestial crests, and luminous gold.',
    previewGradient: 'linear-gradient(135deg, #0c1322 0%, #1c2e4f 100%)',
    defaults: {
      primaryColor: '#d6b66b',
      secondaryColor: '#5b7fa6',
      backgroundColor: '#0c1322',
      surfaceColor: '#131d33',
      textColor: '#f3f6fc',
      fontCombination: 'cinematic-serif',
      buttonStyle: 'outlined-gold',
      decorativeElements: 'celestial-gold',
      backgroundEffect: 'celestial-twinkle',
    },
  },
  'terracotta-sunset': {
    key: 'terracotta-sunset',
    category: 'wedding',
    name: 'Terracotta & Champagne',
    tagline: 'Sunlit clay, warm linen & amber sand',
    description:
      'Earthy terracotta and warm apricot-linen tones crafted for outdoor ceremonies and golden-hour celebrations.',
    previewGradient: 'linear-gradient(135deg, #fdf6f0 0%, #f5dcd0 100%)',
    defaults: {
      primaryColor: '#b8563c',
      secondaryColor: '#c9945b',
      backgroundColor: '#fdf6f0',
      surfaceColor: '#ffffff',
      textColor: '#331f18',
      fontCombination: 'editorial-sans',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'floral-gold',
      backgroundEffect: 'falling-gold-flakes',
    },
  },
  'pearl-couture': {
    key: 'pearl-couture',
    category: 'wedding',
    name: 'Pearl Silk Couture',
    tagline: 'Champagne pearl, rose-gold & atelier script',
    description:
      'Haute-couture silk pearl backdrop with warm rose-gold flourishes, Bodoni display typography, and drifting golden butterflies.',
    previewGradient: 'linear-gradient(135deg, #fffdf9 0%, #f8eae2 55%, #f1d9ce 100%)',
    defaults: {
      primaryColor: '#b67b67',
      secondaryColor: '#cfa568',
      backgroundColor: '#fffcf9',
      surfaceColor: '#ffffff',
      textColor: '#2d201c',
      fontCombination: 'atelier-script',
      buttonStyle: 'pill-gold',
      decorativeElements: 'rose-botanical',
      backgroundEffect: 'golden-butterflies',
    },
  },
  'imperial-velvet': {
    key: 'imperial-velvet',
    category: 'wedding',
    name: 'Imperial Plum Velvet',
    tagline: 'Royal plum, antique champagne & aurora glow',
    description:
      'Opulent evening velvet palette illuminated by burnished champagne gold and dreamy aurora light.',
    previewGradient: 'linear-gradient(135deg, #1b0f1b 0%, #3a1936 60%, #52244a 100%)',
    defaults: {
      primaryColor: '#e4be73',
      secondaryColor: '#b9699a',
      backgroundColor: '#170d17',
      surfaceColor: '#241424',
      textColor: '#fbf5ee',
      fontCombination: 'ethiopian-royal',
      buttonStyle: 'outlined-gold',
      decorativeElements: 'celestial-gold',
      backgroundEffect: 'aurora-glow',
    },
  },
  'birthday-confetti': {
    key: 'birthday-confetti',
    category: 'birthday',
    name: 'Golden Confetti Bash',
    tagline: 'Festive gold, warm coral & sparkling joy',
    description:
      'Warm champagne ivory with festive gold and coral accents, celebratory confetti ornaments, and lively shimmer.',
    previewGradient: 'linear-gradient(135deg, #fffaf3 0%, #fde4c8 60%, #fcd5dc 100%)',
    defaults: {
      primaryColor: '#d97706',
      secondaryColor: '#e11d48',
      backgroundColor: '#fffaf3',
      surfaceColor: '#ffffff',
      textColor: '#291d14',
      fontCombination: 'editorial-sans',
      buttonStyle: 'pill-gold',
      decorativeElements: 'birthday-festive',
      backgroundEffect: 'falling-gold-flakes',
    },
  },
  'birthday-pastel': {
    key: 'birthday-pastel',
    category: 'birthday',
    name: 'Dreamy Pastel Celebration',
    tagline: 'Lavender mist, blush rose & soft petals',
    description:
      'Soft blush-lavender and rose hues paired with playful flourishes and drifting silk petals.',
    previewGradient: 'linear-gradient(135deg, #fdf7ff 0%, #f3e1fc 60%, #fce1ee 100%)',
    defaults: {
      primaryColor: '#9333ea',
      secondaryColor: '#ec4899',
      backgroundColor: '#fdf7ff',
      surfaceColor: '#ffffff',
      textColor: '#2e1a3b',
      fontCombination: 'romantic-script',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'birthday-festive',
      backgroundEffect: 'floating-petals',
    },
  },
  'birthday-midnight': {
    key: 'birthday-midnight',
    category: 'birthday',
    name: 'Midnight VIP Milestone',
    tagline: 'Obsidian night, rose-gold & champagne sparkle',
    description:
      'Sleek obsidian backdrop with champagne gold and rose-gold highlights crafted for milestone birthdays.',
    previewGradient: 'linear-gradient(135deg, #111119 0%, #2b192c 100%)',
    defaults: {
      primaryColor: '#eab308',
      secondaryColor: '#f43f5e',
      backgroundColor: '#111119',
      surfaceColor: '#1b1b29',
      textColor: '#f8fafc',
      fontCombination: 'cinematic-serif',
      buttonStyle: 'outlined-gold',
      decorativeElements: 'celestial-gold',
      backgroundEffect: 'champagne-shimmer',
    },
  },
  'birthday-garden': {
    key: 'birthday-garden',
    category: 'birthday',
    name: 'Sunlit Garden Party',
    tagline: 'Fresh emerald teal, citrus gold & sunlit linen',
    description:
      'Fresh botanical sage, warm citrus amber, and natural linen crafted for daytime birthday gatherings.',
    previewGradient: 'linear-gradient(135deg, #f4fbf8 0%, #d3f2e6 65%, #fef0d3 100%)',
    defaults: {
      primaryColor: '#0f766e',
      secondaryColor: '#f59e0b',
      backgroundColor: '#f4fbf8',
      surfaceColor: '#ffffff',
      textColor: '#132a24',
      fontCombination: 'royal-serif',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'olive-wreath',
      backgroundEffect: 'celestial-twinkle',
    },
  },
  'birthday-gatsby': {
    key: 'birthday-gatsby',
    category: 'birthday',
    name: 'Gatsby Gold Soirée',
    tagline: 'Art-deco obsidian, champagne gold & firework sparks',
    description:
      'Glamorous black-and-gold soirée aesthetic with high-fashion typography and sparkling celebratory bursts.',
    previewGradient: 'linear-gradient(135deg, #0d0d12 0%, #2b2312 65%, #4a3a18 100%)',
    defaults: {
      primaryColor: '#eab308',
      secondaryColor: '#fde68a',
      backgroundColor: '#0d0d12',
      surfaceColor: '#171720',
      textColor: '#faf7ef',
      fontCombination: 'atelier-script',
      buttonStyle: 'outlined-gold',
      decorativeElements: 'celestial-gold',
      backgroundEffect: 'firework-sparks',
    },
  },
  'birthday-royal-rose': {
    key: 'birthday-royal-rose',
    category: 'birthday',
    name: 'Royal Rose Celebration',
    tagline: 'Velvet rose, warm gold & fluttering butterflies',
    description:
      'Radiant rose-petal pink and warm champagne gold designed for elegant, joyful birthday celebrations.',
    previewGradient: 'linear-gradient(135deg, #fff5f8 0%, #fbd6e3 60%, #fde6c8 100%)',
    defaults: {
      primaryColor: '#be185d',
      secondaryColor: '#d97706',
      backgroundColor: '#fff6f9',
      surfaceColor: '#ffffff',
      textColor: '#331523',
      fontCombination: 'romantic-script',
      buttonStyle: 'pill-gold',
      decorativeElements: 'birthday-festive',
      backgroundEffect: 'golden-butterflies',
    },
  },
  'christening-habesha': {
    key: 'christening-habesha',
    category: 'christening',
    name: 'Habesha Cross & Gold',
    tagline: 'Sacred ivory, ceremonial crimson & burnished gold',
    description:
      'Ethiopian Shemma ivory, ceremonial crimson, and burnished gold crafted for Christening (ክርስትና) & spiritual father celebrations.',
    previewGradient: 'linear-gradient(135deg, #fcfaf4 0%, #f1dfb8 65%, #e8c793 100%)',
    defaults: {
      primaryColor: '#b5892e',
      secondaryColor: '#8c2d2d',
      backgroundColor: '#fcfaf4',
      surfaceColor: '#ffffff',
      textColor: '#261b12',
      fontCombination: 'ethiopian-royal',
      buttonStyle: 'pill-gold',
      decorativeElements: 'christian-cross',
      backgroundEffect: 'champagne-shimmer',
      openingEffect: 'sacred-cross',
    },
  },
  'christening-heavenly': {
    key: 'christening-heavenly',
    category: 'christening',
    name: 'Heavenly Sky & Pearl',
    tagline: 'Celestial blue, pearl white & antique gold',
    description:
      'Soft sky-ivory backdrop, celestial sapphire accents, and aurora light for blessed baby Christening invitations.',
    previewGradient: 'linear-gradient(135deg, #f5f9ff 0%, #dbeafe 60%, #fef3c7 100%)',
    defaults: {
      primaryColor: '#3b6ea5',
      secondaryColor: '#c4a35a',
      backgroundColor: '#f5f9ff',
      surfaceColor: '#ffffff',
      textColor: '#172536',
      fontCombination: 'royal-serif',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'christian-cross',
      backgroundEffect: 'aurora-glow',
      openingEffect: 'sacred-cross',
    },
  },
  'christening-blessing': {
    key: 'christening-blessing',
    category: 'christening',
    name: 'Sacred Olive & Linen',
    tagline: 'Blessed olive sage, warm linen & golden butterflies',
    description:
      'Warm natural linen and olive-wreath flourishes paired with fluttering golden butterflies for daytime Christening gatherings.',
    previewGradient: 'linear-gradient(135deg, #f9f7f2 0%, #dce7de 65%, #f4e6cc 100%)',
    defaults: {
      primaryColor: '#4a6b53',
      secondaryColor: '#b8893a',
      backgroundColor: '#f9f7f2',
      surfaceColor: '#ffffff',
      textColor: '#1f2b22',
      fontCombination: 'atelier-script',
      buttonStyle: 'soft-rounded',
      decorativeElements: 'olive-wreath',
      backgroundEffect: 'golden-butterflies',
      openingEffect: 'butterfly-swarm',
    },
  },
};

export function getTemplatesForEventType(eventType: EventType): ThemePresetDefinition[] {
  return Object.values(THEME_PRESETS).filter((preset) => preset.category === eventType);
}

export function getDefaultTemplateForEventType(eventType: EventType): TemplateKey {
  if (eventType === 'birthday') return 'birthday-confetti';
  if (eventType === 'christening') return 'christening-habesha';
  return 'classic-royal';
}

export const FONT_COMBINATIONS: Record<
  FontCombination,
  {
    label: string;
    description: string;
    displayClass: string;
    scriptClass: string;
    bodyClass: string;
  }
> = {
  'royal-serif': {
    label: 'Royal Serif & Script',
    description: 'Cormorant Garamond + Great Vibes + Lora',
    displayClass: 'font-royal-display',
    scriptClass: 'font-script',
    bodyClass: 'font-editorial-body',
  },
  'editorial-sans': {
    label: 'Modern Editorial',
    description: 'Playfair Display + Montserrat',
    displayClass: 'font-playfair',
    scriptClass: 'font-playfair italic',
    bodyClass: 'font-modern-sans',
  },
  'romantic-script': {
    label: 'Romantic Calligraphy',
    description: 'Great Vibes + Cormorant Garamond + Lora',
    displayClass: 'font-royal-display',
    scriptClass: 'font-script',
    bodyClass: 'font-editorial-body',
  },
  'cinematic-serif': {
    label: 'Cinematic Classic',
    description: 'Cinzel + Cormorant Garamond + Montserrat',
    displayClass: 'font-cinzel',
    scriptClass: 'font-script',
    bodyClass: 'font-modern-sans',
  },
  'atelier-script': {
    label: 'Atelier Couture',
    description: 'Bodoni Moda + Alex Brush + Lora',
    displayClass: 'font-bodoni',
    scriptClass: 'font-alex-brush',
    bodyClass: 'font-editorial-body',
  },
  'ethiopian-royal': {
    label: 'Royal Heritage',
    description: 'Italiana + Abyssinica SIL + Great Vibes',
    displayClass: 'font-italiana',
    scriptClass: 'font-script',
    bodyClass: 'font-editorial-body',
  },
};

export const BUTTON_STYLE_OPTIONS: { value: ButtonStyle; label: string }[] = [
  { value: 'pill-gold', label: 'Pill Classic' },
  { value: 'sharp-minimal', label: 'Sharp Minimal' },
  { value: 'soft-rounded', label: 'Soft Rounded' },
  { value: 'outlined-gold', label: 'Outlined Luxury' },
];

export const DECORATIVE_ELEMENT_OPTIONS: {
  value: DecorativeElement;
  label: string;
}[] = [
  { value: 'floral-gold', label: 'Golden Botanical' },
  { value: 'minimal-lines', label: 'Minimal Hairlines' },
  { value: 'rose-botanical', label: 'Romantic Rose' },
  { value: 'celestial-gold', label: 'Celestial Crest' },
  { value: 'habesha-tilet', label: 'Habesha Tilet Geometric' },
  { value: 'olive-wreath', label: 'Olive & Botanical Wreath' },
  { value: 'birthday-festive', label: 'Festive Stars & Confetti' },
  { value: 'christian-cross', label: 'Sacred Cross & Olive' },
  { value: 'none', label: 'None (Clean)' },
];

export const BACKGROUND_EFFECT_OPTIONS: {
  value: BackgroundEffect;
  label: string;
}[] = [
  { value: 'champagne-shimmer', label: 'Champagne Shimmer' },
  { value: 'falling-gold-flakes', label: 'Falling Gold Sparkles' },
  { value: 'floating-petals', label: 'Floating Petals' },
  { value: 'celestial-twinkle', label: 'Celestial Starlight' },
  { value: 'royal-ribbons', label: 'Golden Hearts & Dust' },
  { value: 'golden-butterflies', label: 'Golden Butterflies' },
  { value: 'firework-sparks', label: 'Celebration Fireworks' },
  { value: 'aurora-glow', label: 'Aurora Silk Glow' },
  { value: 'none', label: 'None (Static)' },
];

export const OPENING_EFFECT_OPTIONS: {
  value: OpeningEffect;
  label: string;
}[] = [
  { value: 'curtain-reveal', label: 'Velvet Curtain Reveal' },
  { value: 'wedding-car', label: 'Celebration Car Drive-By' },
  { value: 'card-burst', label: 'Golden Sparkle Burst' },
  { value: 'envelope-fold', label: 'Royal Seal Unfold' },
  { value: 'floral-gate', label: 'Royal Garden Gates' },
  { value: 'butterfly-swarm', label: 'Butterfly Cascade' },
  { value: 'sacred-cross', label: 'Sacred Cross & Blessing' },
  { value: 'orthodox-church', label: 'Orthodox Church Sanctuary' },
];

export function resolveThemeSettings(
  templateKey: TemplateKey,
  overrides?: Partial<ThemeSettings> | null
): ThemeSettings {
  const preset = THEME_PRESETS[templateKey] ?? THEME_PRESETS['classic-royal'];
  return {
    openingEffect: 'curtain-reveal',
    ...preset.defaults,
    ...(overrides ?? {}),
  };
}

export function isDarkTheme(theme: ThemeSettings, templateKey: TemplateKey): boolean {
  if (
    templateKey === 'luxury-dark' ||
    templateKey === 'midnight-sapphire' ||
    templateKey === 'imperial-velvet' ||
    templateKey === 'birthday-midnight' ||
    templateKey === 'birthday-gatsby'
  ) {
    return true;
  }
  const hex = theme.backgroundColor.replace('#', '');
  if (hex.length !== 6) return false;
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.45;
}

export function getButtonClasses(style: ButtonStyle): string {
  switch (style) {
    case 'sharp-minimal':
      return 'rounded-none tracking-[0.2em] uppercase text-xs font-medium';
    case 'soft-rounded':
      return 'rounded-2xl tracking-wide font-medium';
    case 'outlined-gold':
      return 'rounded-full tracking-[0.16em] uppercase text-xs font-semibold border';
    case 'pill-gold':
    default:
      return 'rounded-full tracking-[0.12em] uppercase text-xs font-semibold';
  }
}
