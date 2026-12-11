export interface CompanyProfile {
  companyName: string;
  brandMark: string;
  heroTagline: string;
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutExperienceYears: string;
  aboutImage: string;
  vision: string;
  mission: string;
  address: string;
  phone: string;
  email: string;
  operatingHours: string;
  statHotels: string;
  statMeetingRooms: string;
  statMaxPax: string;
  statGuests: string;
  updatedAt: string;
}

export interface HotelUnit {
  id: number;
  name: string;
  slug: string;
  brand: string;
  city: string;
  shortDescription: string;
  description: string;
  address: string;
  phone: string;
  image: string;
  createdAt: string;
}

export type ServiceCategory =
  | 'Paket Rapat'
  | 'Venue'
  | 'Gathering'
  | 'Perayaan'
  | 'Kids Activity';

export interface ServicePackage {
  id: number;
  hotelId: number;
  title: string;
  slug: string;
  category: ServiceCategory;
  capacityPax: number;
  priceStart: number;
  summary: string;
  description: string;
  facilities: string[];
  image: string;
  isFeatured: boolean;
  createdAt: string;
}

export interface Article {
  id: number;
  title: string;
  slug: string;
  category: string;
  author: string;
  summary: string;
  content: string;
  image: string;
  publishedAt: string;
  status: 'published' | 'draft';
  createdAt: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  hotelId: number | null;
  caption: string;
  image: string;
  createdAt: string;
}

export interface ContactMessage {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  createdAt: string;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface DashboardSummary {
  totalHotels: number;
  totalServices: number;
  totalArticles: number;
  publishedArticles: number;
  totalGallery: number;
  totalMessages: number;
  unreadMessages: number;
}
