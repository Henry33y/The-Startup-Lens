export interface LensHub {
  city: string;
  country: string;
  builders: number;
  slug: string;
}

export function getHubStepDegrees(hubCount: number): number {
  return hubCount > 0 ? 360 / hubCount : 0;
}
