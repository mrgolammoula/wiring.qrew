export interface OklchColor {
  l: number; // 0..1
  c: number; // 0..0.4
  h: number; // 0..360
  alpha?: number; // 0..1
}

export interface RgbColor {
  r: number; // 0..255
  g: number; // 0..255
  b: number; // 0..255
  alpha: number; // 0..1
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function normalizeHue(hue: number): number {
  const mod = hue % 360;
  return mod < 0 ? mod + 360 : mod;
}

function linearToSrgbChannel(channel: number): number {
  const c = clamp(channel, 0, 1);
  if (c <= 0.0031308) {
    return 12.92 * c;
  }
  return 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
}

function srgbToLinearChannel(channel: number): number {
  const c = clamp(channel, 0, 1);
  if (c <= 0.04045) {
    return c / 12.92;
  }
  return Math.pow((c + 0.055) / 1.055, 2.4);
}

/**
 * Converts OKLCH to unbounded linear sRGB channels to test gamut membership.
 */
function oklchToLinearRgbRaw(l: number, c: number, h: number): [number, number, number] {
  const rad = (normalizeHue(h) * Math.PI) / 180;
  const a = c * Math.cos(rad);
  const b = c * Math.sin(rad);

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;

  const l3 = l_ * l_ * l_;
  const m3 = m_ * m_ * m_;
  const s3 = s_ * s_ * s_;

  const r = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
  const g = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
  const bl = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;

  return [r, g, bl];
}

function isInSrgbGamut(r: number, g: number, b: number): boolean {
  const eps = 0.0005;
  return r >= -eps && r <= 1 + eps && g >= -eps && g <= 1 + eps && b >= -eps && b <= 1 + eps;
}

/**
 * Binary-searches chroma downward at fixed perceptual lightness and hue
 * until the color fits cleanly inside the sRGB gamut.
 */
export function clampOklchToSrgb(l: number, c: number, h: number, alpha = 1): OklchColor {
  const clampedL = clamp(l, 0, 1);
  const normalizedH = normalizeHue(h);
  const targetC = Math.max(0, c);

  const [r0, g0, b0] = oklchToLinearRgbRaw(clampedL, targetC, normalizedH);
  if (isInSrgbGamut(r0, g0, b0)) {
    return { l: clampedL, c: targetC, h: normalizedH, alpha };
  }

  let low = 0;
  let high = targetC;
  for (let i = 0; i < 16; i += 1) {
    const mid = (low + high) / 2;
    const [r, g, b] = oklchToLinearRgbRaw(clampedL, mid, normalizedH);
    if (isInSrgbGamut(r, g, b)) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return { l: clampedL, c: low, h: normalizedH, alpha };
}

export function oklchToRgb(color: OklchColor): RgbColor {
  const safe = clampOklchToSrgb(color.l, color.c, color.h, color.alpha ?? 1);
  const [lr, lg, lb] = oklchToLinearRgbRaw(safe.l, safe.c, safe.h);
  return {
    r: Math.round(linearToSrgbChannel(lr) * 255),
    g: Math.round(linearToSrgbChannel(lg) * 255),
    b: Math.round(linearToSrgbChannel(lb) * 255),
    alpha: clamp(safe.alpha ?? 1, 0, 1),
  };
}

export function formatOklch(l: number, c: number, h: number, alpha = 1): string {
  const safe = clampOklchToSrgb(l, c, h, alpha);
  const lStr = safe.l.toFixed(4).replace(/\.?0+$/, '');
  const cStr = safe.c.toFixed(4).replace(/\.?0+$/, '');
  const hStr = safe.h.toFixed(1).replace(/\.0$/, '');
  if (safe.alpha !== undefined && safe.alpha < 1) {
    const aStr = clamp(safe.alpha, 0, 1).toFixed(3).replace(/\.?0+$/, '');
    return `oklch(${lStr} ${cStr} ${hStr} / ${aStr})`;
  }
  return `oklch(${lStr} ${cStr} ${hStr})`;
}

export function oklchToHex(l: number, c: number, h: number): string {
  const { r, g, b } = oklchToRgb({ l, c, h });
  const toHex = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function rgbToOklch(rgb: RgbColor): OklchColor {
  const r = srgbToLinearChannel(rgb.r / 255);
  const g = srgbToLinearChannel(rgb.g / 255);
  const b = srgbToLinearChannel(rgb.b / 255);

  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);

  const okL = 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_;
  const okA = 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_;
  const okB = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_;

  const c = Math.sqrt(okA * okA + okB * okB);
  const h = c < 0.0001 ? 0 : normalizeHue((Math.atan2(okB, okA) * 180) / Math.PI);

  return { l: clamp(okL, 0, 1), c, h, alpha: rgb.alpha };
}

/**
 * Parses a hex, rgb(a), or oklch CSS color directly into OKLCH.
 * Preserves exact hue/chroma for valid `oklch(...)` strings.
 */
export function cssColorToOklch(input: string): OklchColor | null {
  const trimmed = input.trim().toLowerCase();
  const oklchMatch = trimmed.match(
    /^oklch\(\s*([0-9.]+%?)\s+([0-9.]+)\s+([0-9.-]+(?:deg)?)(?:\s*\/\s*([0-9.]+%?))?\s*\)$/
  );
  if (oklchMatch) {
    const rawL = oklchMatch[1];
    const l = rawL.endsWith('%') ? parseFloat(rawL) / 100 : parseFloat(rawL);
    const c = parseFloat(oklchMatch[2]);
    const h = parseFloat(oklchMatch[3]);
    let alpha = 1;
    if (oklchMatch[4]) {
      alpha = oklchMatch[4].endsWith('%')
        ? parseFloat(oklchMatch[4]) / 100
        : parseFloat(oklchMatch[4]);
    }
    if (![l, c, h, alpha].some(Number.isNaN)) {
      return { l: clamp(l, 0, 1), c: Math.max(0, c), h: normalizeHue(h), alpha: clamp(alpha, 0, 1) };
    }
  }

  const rgb = parseCssColor(input);
  return rgb ? rgbToOklch(rgb) : null;
}

/**
 * Converts any valid CSS color (e.g. `#2563EB`) into clamped accent seed parameters.
 */
export function colorToAccentSeed(cssColor: string): { hue: number; chroma: number } | null {
  const oklch = cssColorToOklch(cssColor);
  if (!oklch) return null;
  return {
    hue: Math.round(normalizeHue(oklch.h)),
    chroma: Math.round(clamp(oklch.c, 0.02, 0.28) * 1000) / 1000,
  };
}

/**
 * Converts accent seed hue/chroma into an sRGB hex string for swatch displays & `<input type="color">`.
 */
export function seedToHex(hue: number, chroma: number, lightness = 0.55): string {
  return oklchToHex(clamp(lightness, 0.1, 0.95), clamp(chroma, 0, 0.3), normalizeHue(hue));
}

export function parseCssColor(input: string): RgbColor | null {
  const trimmed = input.trim().toLowerCase();

  if (trimmed.startsWith('#')) {
    const hex = trimmed.slice(1);
    if (hex.length === 3 || hex.length === 4) {
      const r = parseInt(hex[0] + hex[0], 16);
      const g = parseInt(hex[1] + hex[1], 16);
      const b = parseInt(hex[2] + hex[2], 16);
      const a = hex.length === 4 ? parseInt(hex[3] + hex[3], 16) / 255 : 1;
      if ([r, g, b, a].some(Number.isNaN)) return null;
      return { r, g, b, alpha: a };
    }
    if (hex.length === 6 || hex.length === 8) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
      if ([r, g, b, a].some(Number.isNaN)) return null;
      return { r, g, b, alpha: a };
    }
    return null;
  }

  const oklchMatch = trimmed.match(
    /^oklch\(\s*([0-9.]+%?)\s+([0-9.]+)\s+([0-9.-]+(?:deg)?)(?:\s*\/\s*([0-9.]+%?))?\s*\)$/
  );
  if (oklchMatch) {
    const rawL = oklchMatch[1];
    const l = rawL.endsWith('%') ? parseFloat(rawL) / 100 : parseFloat(rawL);
    const c = parseFloat(oklchMatch[2]);
    const h = parseFloat(oklchMatch[3]);
    let alpha = 1;
    if (oklchMatch[4]) {
      alpha = oklchMatch[4].endsWith('%')
        ? parseFloat(oklchMatch[4]) / 100
        : parseFloat(oklchMatch[4]);
    }
    if ([l, c, h, alpha].some(Number.isNaN)) return null;
    return oklchToRgb({ l, c, h, alpha });
  }

  const rgbMatch = trimmed.match(
    /^rgba?\(\s*([0-9.]+)[,\s]+([0-9.]+)[,\s]+([0-9.]+)(?:[,\s/]+([0-9.]+%?))?\s*\)$/
  );
  if (rgbMatch) {
    const r = clamp(Math.round(parseFloat(rgbMatch[1])), 0, 255);
    const g = clamp(Math.round(parseFloat(rgbMatch[2])), 0, 255);
    const b = clamp(Math.round(parseFloat(rgbMatch[3])), 0, 255);
    let alpha = 1;
    if (rgbMatch[4]) {
      alpha = rgbMatch[4].endsWith('%') ? parseFloat(rgbMatch[4]) / 100 : parseFloat(rgbMatch[4]);
    }
    if ([r, g, b, alpha].some(Number.isNaN)) return null;
    return { r, g, b, alpha };
  }

  return null;
}

export function relativeLuminance(rgb: RgbColor): number {
  const r = srgbToLinearChannel(rgb.r / 255);
  const g = srgbToLinearChannel(rgb.g / 255);
  const b = srgbToLinearChannel(rgb.b / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Alpha-composites foreground over opaque background before computing WCAG 2.1 ratio.
 */
export function compositeOver(fg: RgbColor, bg: RgbColor): RgbColor {
  if (fg.alpha >= 1) return fg;
  const a = clamp(fg.alpha, 0, 1);
  return {
    r: Math.round(fg.r * a + bg.r * (1 - a)),
    g: Math.round(fg.g * a + bg.g * (1 - a)),
    b: Math.round(fg.b * a + bg.b * (1 - a)),
    alpha: 1,
  };
}

export function contrastRatio(foregroundCss: string, backgroundCss: string): number {
  const bg = parseCssColor(backgroundCss);
  const fgRaw = parseCssColor(foregroundCss);
  if (!bg || !fgRaw) return 1;
  const fg = compositeOver(fgRaw, bg);
  const lumA = relativeLuminance(fg);
  const lumB = relativeLuminance(bg);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Picks high-contrast ink (near-white or near-black tinted subtly with hue)
 * against a given background color.
 */
export function solveAccessibleInk(backgroundCss: string, hue: number): {
  color: string;
  ratio: number;
  isDarkInk: boolean;
} {
  const lightInk = formatOklch(0.985, 0.006, hue);
  const darkInk = formatOklch(0.16, 0.015, hue);
  const lightRatio = contrastRatio(lightInk, backgroundCss);
  const darkRatio = contrastRatio(darkInk, backgroundCss);

  if (darkRatio >= lightRatio) {
    return { color: darkInk, ratio: darkRatio, isDarkInk: true };
  }
  return { color: lightInk, ratio: lightRatio, isDarkInk: false };
}

/**
 * Adjusts OKLCH lightness so a foreground color meets minContrast against backgroundCss.
 */
export function solveContrastLightness(
  preferredL: number,
  chroma: number,
  hue: number,
  backgroundCss: string,
  minContrast: number,
  direction: 'darker' | 'lighter' | 'auto' = 'auto'
): string {
  const bg = parseCssColor(backgroundCss);
  if (!bg) return formatOklch(preferredL, chroma, hue);

  const bgLum = relativeLuminance(bg);
  const initial = formatOklch(preferredL, chroma, hue);
  if (contrastRatio(initial, backgroundCss) >= minContrast) {
    return initial;
  }

  const goDarker =
    direction === 'darker' || (direction === 'auto' && bgLum > 0.35);

  let low = goDarker ? 0.06 : preferredL;
  let high = goDarker ? preferredL : 0.97;
  let best = formatOklch(goDarker ? low : high, chroma, hue);

  for (let i = 0; i < 18; i += 1) {
    const mid = (low + high) / 2;
    const candidate = formatOklch(mid, chroma, hue);
    const ratio = contrastRatio(candidate, backgroundCss);
    if (ratio >= minContrast) {
      best = candidate;
      if (goDarker) {
        low = mid;
      } else {
        high = mid;
      }
    } else if (goDarker) {
      high = mid;
    } else {
      low = mid;
    }
  }

  return best;
}

/**
 * Solves an accent color that simultaneously hits >= 3:1 against bgSurface (for Safari/Chrome native controls)
 * and >= 4.5:1 against its chosen --text-on-accent ink.
 */
export function solveAccentPair(
  hue: number,
  chroma: number,
  bgSurfaceCss: string,
  mode: 'light' | 'dark'
): {
  accentDefault: string;
  accentHover: string;
  accentActive: string;
  textOnAccent: string;
} {
  const startL = mode === 'light' ? 0.54 : 0.67;
  let bestL = startL;

  // Search outward from startL to find the closest lightness that hits >= 4.5:1 with ink AND >= 3.0:1 with bgSurface
  const step = mode === 'light' ? -0.015 : 0.015;
  for (let i = 0; i < 30; i += 1) {
    const l = clamp(startL + step * i, 0.25, 0.86);
    const candidate = formatOklch(l, chroma, hue);
    const ink = solveAccessibleInk(candidate, hue);
    const surfaceRatio = contrastRatio(candidate, bgSurfaceCss);
    if (ink.ratio >= 4.5 && surfaceRatio >= 3.0) {
      bestL = l;
      break;
    }
  }

  // Fallback check in opposite direction (e.g. bright yellow in light mode needs higher lightness for dark ink OR lower for white ink)
  const firstCandidate = formatOklch(bestL, chroma, hue);
  const firstInk = solveAccessibleInk(firstCandidate, hue);
  if (firstInk.ratio < 4.5 || contrastRatio(firstCandidate, bgSurfaceCss) < 3.0) {
    for (let i = 1; i < 35; i += 1) {
      const l = clamp(startL - step * i, 0.25, 0.9);
      const candidate = formatOklch(l, chroma, hue);
      const ink = solveAccessibleInk(candidate, hue);
      const surfaceRatio = contrastRatio(candidate, bgSurfaceCss);
      if (ink.ratio >= 4.5 && surfaceRatio >= 3.0) {
        bestL = l;
        break;
      }
    }
  }

  const accentDefault = formatOklch(bestL, chroma, hue);
  const finalInk = solveAccessibleInk(accentDefault, hue);

  // Hover shifts away from surface; if dark ink, slightly darken hover; if light ink, adjust gently while preserving contrast
  const hoverDelta = mode === 'light' ? (finalInk.isDarkInk ? -0.05 : -0.04) : 0.05;
  const activeDelta = mode === 'light' ? (finalInk.isDarkInk ? -0.09 : -0.08) : 0.09;

  return {
    accentDefault,
    accentHover: formatOklch(clamp(bestL + hoverDelta, 0.2, 0.92), chroma, hue),
    accentActive: formatOklch(clamp(bestL + activeDelta, 0.16, 0.94), chroma, hue),
    textOnAccent: finalInk.color,
  };
}
