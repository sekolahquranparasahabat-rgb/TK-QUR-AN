export interface SchoolSettings {
  id: string;
  name: string;
  tagline: string;
  positioning: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  badges: string[];
  primaryCtaText: string;
  secondaryCtaText: string;
  thirdCtaText: string;
  
  // Contact & Local SEO (NAP)
  address: string;
  village: string; // Kampung Baru
  district: string; // Muara Tembesi
  regency: string; // Batang Hari
  province: string; // Jambi
  phone: string;
  whatsappMain: string;
  whatsappContactPerson1: string; // Ustadzah Eka Lusiana
  whatsappContactPerson2: string; // Ustadz Ilyas Hasim Yusuf S.Pd., C.EQT
  contactPerson1Name: string;
  contactPerson2Name: string;
  email: string;
  operatingHours: string;
  googleMapsEmbedUrl: string;
  
  // Social Media
  instagram: string;
  facebook: string;
  youtube: string;
  tiktok: string;
  
  // Brand Colors & Assets
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logoUrl: string;
  faviconUrl: string;
  
  // School Profile Details
  history: string;
  profileText: string;
  vision: string;
  mission: string[];
  goals: string[];
  headmasterName: string;
  headmasterTitle: string;
  headmasterWelcome: string;
  headmasterPhoto: string;
  legalityNpsn: string;
  legalityFoundation: string;
  legalityDecree: string;
  
  // PPDB Settings
  academicYear: string;
  ppdbStatus: 'BUKA' | 'SEGERA' | 'DITUTUP';
  ppdbQuota: number;
  ppdbRegisteredCount: number;
  ppdbFeeRegistration: number;
  ppdbFeeMonthly: number;
  ppdbRequirements: string[];
  ppdbStages: { step: number; title: string; desc: string }[];
  ppdbFacilities: string[];

  // Announcement
  announcementActive: boolean;
  announcementText: string;
  announcementLink?: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  slug: string;
  category: 'quran' | 'adab' | 'akademik' | 'kreativitas' | 'motorik';
  iconName: string;
  ageGroup: string;
  shortDesc: string;
  fullDesc: string;
  objectives: string[];
  order: number;
  isActive: boolean;
}

export interface TahfizhProgram {
  id: string;
  title: string;
  targetLevel: string;
  targetSurahs: string[];
  dailyMethods: string[];
  schedule: string;
  description: string;
  journeySteps: { step: number; label: string; description: string; icon: string }[];
  audioTalaqqiSampleUrl?: string;
  order: number;
  isActive: boolean;
}

export interface TeacherItem {
  id: string;
  name: string;
  role: string;
  specialty: string;
  education: string;
  bio: string;
  photoUrl: string;
  phone?: string;
  order: number;
  isActive: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: 'Tahfizh' | 'Pembelajaran' | 'Ibadah' | 'Outdoor' | 'Kreativitas' | 'Kegiatan Sekolah' | 'PPDB';
  imageUrl: string;
  date: string;
  isFeatured: boolean;
  order: number;
}

export interface ArticleItem {
  id: string;
  title: string;
  slug: string;
  category: 'Berita Sekolah' | 'Tahfizh' | 'Parenting' | 'Pendidikan Anak' | 'Kegiatan' | 'PPDB';
  featuredImage: string;
  excerpt: string;
  content: string;
  author: string;
  publishedDate: string;
  readTimeMinutes: number;
  seoTitle: string;
  metaDescription: string;
  focusKeyword: string;
  canonicalUrl?: string;
  isPublished: boolean;
}

export interface PpdbApplication {
  id: string;
  registrationNumber: string;
  childFullName: string;
  childNickname: string;
  gender: 'Laki-laki' | 'Perempuan';
  birthPlace: string;
  birthDate: string;
  fatherName: string;
  fatherOccupation: string;
  motherName: string;
  motherOccupation: string;
  parentWhatsapp: string;
  homeAddress: string;
  previousSchool?: string;
  notes?: string;
  programChoice: string;
  status: 'Menunggu Verifikasi' | 'Lulus Berkas' | 'Diterima' | 'Cadangan' | 'Ditolak';
  paymentStatus: 'Belum Bayar' | 'Menunggu Konfirmasi' | 'Lunas';
  paymentProofUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TestimonialItem {
  id: string;
  parentName: string;
  childName?: string;
  roleDescription: string; // e.g. "Wali Murid Ananda Fatih (Kelompok B)"
  photoUrl?: string;
  content: string;
  rating: number;
  isPublished: boolean;
  createdAt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'PPDB' | 'Kurikulum & Tahfizh' | 'Fasilitas & Biaya' | 'Keseharian & Makanan';
  order: number;
  isActive: boolean;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  category: 'Akademik' | 'Tahfizh' | 'Parenting' | 'Kegiatan Anak' | 'Libur';
  date: string;
  time: string;
  location: string;
  description: string;
  isUpcoming: boolean;
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  logoUrl?: string;
  instructions: string;
  isQris?: boolean;
}

export interface StudentProgress {
  id: string;
  studentId: string;
  nis: string;
  fullName: string;
  className: string;
  currentJuz: string;
  lastMemorizedSurah: string;
  lastMemorizedAyah: string;
  totalSurahsMemorized: number;
  targetSurahsTotal: number;
  adabRating: number; // 1-5
  wuduPrayerRating: number; // 1-5
  socialSkillRating: number; // 1-5
  teacherNotes: string;
  updatedDate: string;
}

export interface UserAccount {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: 'admin' | 'editor';
  phone?: string;
  isTwoFactorEnabled: boolean;
  lastLogin?: string;
}

export interface SeoSettings {
  googleSearchConsoleVerification: string;
  googleAnalyticsId: string;
  googleTagManagerId: string;
  defaultMetaTitle: string;
  defaultMetaDescription: string;
  defaultOgImage: string;
  keywords: string[];
  localKeywords: string[];
  structuredDataEnabled: boolean;
}

export interface AuditLog {
  id: string;
  action: string;
  performedBy: string;
  targetResource: string;
  details: string;
  timestamp: string;
  ipAddress?: string;
}
