export interface CountryPhoneOption {
  code: string;
  name: string;
  flag: string;
  dialCode: string;
  placeholder: string;
  pattern: RegExp;
  hint: string;
}

export const COUNTRY_PHONE_OPTIONS: CountryPhoneOption[] = [
  {
    code: 'ET',
    name: 'Ethiopia',
    flag: '🇪🇹',
    dialCode: '+251',
    placeholder: '911 234 567',
    pattern: /^[79]\d{8}$/,
    hint: '9 digits starting with 9 or 7 (e.g., 911234567)',
  },
  {
    code: 'US',
    name: 'United States / Canada',
    flag: '🇺🇸',
    dialCode: '+1',
    placeholder: '202 555 0143',
    pattern: /^[2-9]\d{9}$/,
    hint: '10 digits (e.g., 2025550143)',
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    dialCode: '+44',
    placeholder: '7700 900077',
    pattern: /^[1-9]\d{9}$/,
    hint: '10 digits (e.g., 7700900077)',
  },
  {
    code: 'AE',
    name: 'UAE',
    flag: '🇦🇪',
    dialCode: '+971',
    placeholder: '50 123 4567',
    pattern: /^5\d{8}$/,
    hint: '9 digits starting with 5 (e.g., 501234567)',
  },
  {
    code: 'SA',
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    dialCode: '+966',
    placeholder: '50 123 4567',
    pattern: /^5\d{8}$/,
    hint: '9 digits starting with 5 (e.g., 501234567)',
  },
  {
    code: 'DE',
    name: 'Germany',
    flag: '🇩🇪',
    dialCode: '+49',
    placeholder: '151 23456789',
    pattern: /^[1-9]\d{9,10}$/,
    hint: '10–11 digits',
  },
  {
    code: 'FR',
    name: 'France',
    flag: '🇫🇷',
    dialCode: '+33',
    placeholder: '6 12 34 56 78',
    pattern: /^[1-9]\d{8}$/,
    hint: '9 digits (e.g., 612345678)',
  },
  {
    code: 'IT',
    name: 'Italy',
    flag: '🇮🇹',
    dialCode: '+39',
    placeholder: '312 345 6789',
    pattern: /^\d{9,10}$/,
    hint: '9–10 digits',
  },
  {
    code: 'SE',
    name: 'Sweden',
    flag: '🇸🇪',
    dialCode: '+46',
    placeholder: '70 123 45 67',
    pattern: /^[1-9]\d{6,9}$/,
    hint: '7–10 digits',
  },
  {
    code: 'NO',
    name: 'Norway',
    flag: '🇳🇴',
    dialCode: '+47',
    placeholder: '412 34 567',
    pattern: /^\d{8}$/,
    hint: '8 digits',
  },
  {
    code: 'NL',
    name: 'Netherlands',
    flag: '🇳🇱',
    dialCode: '+31',
    placeholder: '6 12345678',
    pattern: /^[1-9]\d{8}$/,
    hint: '9 digits',
  },
  {
    code: 'AU',
    name: 'Australia',
    flag: '🇦🇺',
    dialCode: '+61',
    placeholder: '412 345 678',
    pattern: /^[2-9]\d{8}$/,
    hint: '9 digits',
  },
  {
    code: 'KE',
    name: 'Kenya',
    flag: '🇰🇪',
    dialCode: '+254',
    placeholder: '712 345 678',
    pattern: /^[17]\d{8}$/,
    hint: '9 digits starting with 7 or 1',
  },
  {
    code: 'ZA',
    name: 'South Africa',
    flag: '🇿🇦',
    dialCode: '+27',
    placeholder: '82 123 4567',
    pattern: /^[1-9]\d{8}$/,
    hint: '9 digits',
  },
];

export function getCountryPhoneOption(dialCode: string): CountryPhoneOption {
  return (
    COUNTRY_PHONE_OPTIONS.find((c) => c.dialCode === dialCode) ??
    COUNTRY_PHONE_OPTIONS[0]
  );
}

export function normalizeNationalPhone(raw: string): string {
  const digitsOnly = raw.replace(/[^\d]/g, '');
  return digitsOnly.replace(/^0+/, '');
}

export function validateCountryPhone(
  dialCode: string,
  rawLocal: string
): { valid: boolean; e164: string; error?: string } {
  const country = getCountryPhoneOption(dialCode);
  const national = normalizeNationalPhone(rawLocal);

  if (!national) {
    return {
      valid: false,
      e164: '',
      error: 'Phone number is required',
    };
  }

  if (!country.pattern.test(national)) {
    return {
      valid: false,
      e164: '',
      error: `Invalid ${country.name} phone number (${country.hint})`,
    };
  }

  return {
    valid: true,
    e164: `${country.dialCode}${national}`,
  };
}
