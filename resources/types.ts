export interface Architecture {
  index: string;
  category: string;
  title: string;
  client: string;
  description: string;
  image: string;
  github: string;
  /** Public URL, only for projects that are deployed. */
  live?: string;
  stack: string[];
  coreFeatures: string[];
}
