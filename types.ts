
export interface Game {
  id: string;
  title: string;
  url: string;
  description: string;
  thumbnailText: string;
}

export interface SiteConfig {
  version: string;
  environment: 'school' | 'development' | 'production';
}
