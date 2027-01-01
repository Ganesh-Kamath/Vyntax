const makeMonogramSvg = (label: string, bg: string, fg: string): string =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="16" fill="${bg}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="monospace" font-weight="700" font-size="26" fill="${fg}">${label}</text></svg>`
  )}`;

export interface AvatarPreset {
  name: string;
  url: string;
}

export const AVATAR_PRESETS: AvatarPreset[] = [
  { name: 'Periwinkle', url: makeMonogramSvg('VX', '#151926', '#8EA8FF') },
  { name: 'Porcelain', url: makeMonogramSvg('PY', '#F1EEE7', '#10131C') },
  { name: 'Terminal', url: makeMonogramSvg('>_', '#10131C', '#34D399') },
  { name: 'TypeScript', url: makeMonogramSvg('TS', '#151926', '#A5BAFF') },
  { name: 'Systems', url: makeMonogramSvg('C+', '#1B2030', '#F1EEE7') },
  { name: 'Web', url: makeMonogramSvg('{}', '#10131C', '#FBBF24') },
];

export const DEFAULT_AVATAR_URL = AVATAR_PRESETS[0].url;

/**
 * Validates user-supplied or persisted avatar URLs against safe local SVG data URLs
 * or standard HTTP(S) / relative paths, avoiding unsafe URI schemes and broken external seeds.
 */
export function resolveSafeAvatarUrl(rawUrl?: string | null): string {
  if (typeof rawUrl !== 'string') return DEFAULT_AVATAR_URL;
  const trimmed = rawUrl.trim();
  if (!trimmed) return DEFAULT_AVATAR_URL;

  // Reject legacy external dicebear fallback in favor of local offline SVG
  if (trimmed.includes('api.dicebear.com')) {
    return DEFAULT_AVATAR_URL;
  }

  if (trimmed.startsWith('data:image/svg+xml;') || trimmed.startsWith('data:image/png;base64,') || trimmed.startsWith('data:image/jpeg;base64,')) {
    // Reject embedded scripts inside SVG data URIs
    const decoded = trimmed.toLowerCase();
    if (decoded.includes('<script') || decoded.includes('javascript:') || decoded.includes('onload=')) {
      return DEFAULT_AVATAR_URL;
    }
    return trimmed;
  }

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return trimmed;
    }
  } catch {
    return DEFAULT_AVATAR_URL;
  }

  return DEFAULT_AVATAR_URL;
}
