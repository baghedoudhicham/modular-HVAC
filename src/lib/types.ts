/** Content contract shared by Astro service tiles and static service pages. */
export interface Service {
  id: string;
  number: string;
  title: string;
  kicker: string;
  description: string;
  marker: string;
  motif: string;
  symptoms: string[];
  scope: string[];
  safeSteps: string[];
  heroLine?: string;
}
