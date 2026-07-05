export interface SupportCard {
  id: string;
  iconType: 'blue-circular' | 'green-circular' | 'purple-circular' | 'orange-shield' | 'blue-headphone';
  title: string;
  description: string;
  pdfUrl?: string;
  phoneNumbers?: string[];
  email?: string;
  timings?: string;
}

export interface VideoCard {
  id: string;
  title: string;
  subtitle: string;
  thumbnail: string;
  videoDuration: string;
  youtubeId?: string;
  explanation?: string;
  instructions?: string[];
  tips?: string[];
  notes?: string[];
  faqs?: { question: string; answer: string }[];
  relatedButtons?: string[];
}
