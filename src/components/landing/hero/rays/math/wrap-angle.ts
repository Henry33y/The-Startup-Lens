const TAU = Math.PI * 2;

export const wrapAngle = (angle: number) =>
  ((((angle + Math.PI) % TAU) + TAU) % TAU) - Math.PI;
