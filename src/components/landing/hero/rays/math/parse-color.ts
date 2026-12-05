import { clamp } from "@/components/landing/hero/rays/math/clamp";

const HEX_PATTERN = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
const RGB_PATTERN = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i;
const CHANNEL_MAX = 255;
const CHANNEL_STEP = 2;

export function parseColor(value: string): number[] {
  const text = String(value || "").trim();
  const hex = HEX_PATTERN.exec(text);

  if (hex) {
    const full =
      hex[1].length === 3
        ? hex[1].replace(/./g, (digit) => digit + digit)
        : hex[1];
    return [0, CHANNEL_STEP, 4].map(
      (index) => parseInt(full.slice(index, index + CHANNEL_STEP), 16) / CHANNEL_MAX
    );
  }

  const rgb = RGB_PATTERN.exec(text);
  if (rgb) {
    return [rgb[1], rgb[2], rgb[3]].map((channel) =>
      clamp(parseFloat(channel) / CHANNEL_MAX, 0, 1)
    );
  }

  return [1, 1, 1];
}
