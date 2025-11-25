export interface SingerData {
  name: string;
  bio: string;
  topSongs: string[];
  recentWorks: string[];
}

export interface SearchResult {
  data: SingerData | null;
  sources: { uri: string; title: string }[];
}