import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import type {
  SchoolSettings,
  ProgramItem,
  TahfizhProgram,
  TeacherItem,
  GalleryItem,
  ArticleItem,
  PpdbApplication,
  TestimonialItem,
  FaqItem,
  ScheduleEvent,
  BankAccount,
  StudentProgress,
  UserAccount,
  SeoSettings,
  AuditLog
} from '../src/types/index.ts';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

export interface DatabaseSchema {
  settings: SchoolSettings;
  programs: ProgramItem[];
  tahfizh: TahfizhProgram[];
  teachers: TeacherItem[];
  gallery: GalleryItem[];
  articles: ArticleItem[];
  ppdb: PpdbApplication[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  schedules: ScheduleEvent[];
  bankAccounts: BankAccount[];
  students: StudentProgress[];
  users: (UserAccount & { passwordHash: string; salt: string })[];
  seo: SeoSettings;
  auditLogs: AuditLog[];
}

function hashPassword(password: string, salt: string): string {
  return crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
}

export function generateSalt(): string {
  return crypto.randomBytes(16).toString('hex');
}

export function verifyPassword(password: string, hash: string, salt: string): boolean {
  const check = hashPassword(password, salt);
  return check === hash;
}

const defaultAdminSalt = generateSalt();
const initialAdminPassword = process.env.ADMIN_INITIAL_PASSWORD || 'sahabat_tahfizh_2025';
const defaultAdminHash = hashPassword(initialAdminPassword, defaultAdminSalt);

const defaultEditorSalt = generateSalt();
const defaultEditorHash = hashPassword('editor_sahabat_2025', defaultEditorSalt);

export const initialData: DatabaseSchema = {
  settings: {
    id: 'school_main',
    name: "TK QUR'AN PARA SAHABAT KAMPUNG BARU",
    tagline: "Tumbuh Bersama Al-Qur'an, Beradab Sejak Dini",
    positioning: "Sekolah Tahfizh Qur'an untuk Generasi Qur'ani, Cerdas, Mandiri, dan Berakhlak Mulia.",
    heroHeadline: "Menumbuhkan Generasi Qur'ani Sejak Usia Dini",
    heroSubheadline: "Mendampingi ananda mencintai Al-Qur'an, menghafalnya, membiasakan ibadah, membangun adab, serta belajar melalui pengalaman yang menyenangkan.",
    heroImage: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80",
    badges: [
      "Tahfizh Qur'an",
      "Pendidikan Adab",
      "Pembiasaan Ibadah",
      "Belajar Menyenangkan"
    ],
    primaryCtaText: "Daftar PPDB Online",
    secondaryCtaText: "Konsultasi Sekolah",
    thirdCtaText: "Lihat Program Unggulan",
    
    // Address & Local SEO (NAP)
    address: "Desa Kampung Baru, Kec. Muara Tembesi",
    village: "Kampung Baru",
    district: "Muara Tembesi",
    regency: "Batang Hari",
    province: "Jambi",
    phone: "085840829386",
    whatsappMain: "085840829386",
    whatsappContactPerson1: "085840829386",
    whatsappContactPerson2: "081261757985",
    contactPerson1Name: "Ustadzah Eka Lusiana, S.Pd., C,EQT.",
    contactPerson2Name: "Admin : Ustadz Ilyas Hasim Yusuf, S.Pd., C,EQT.",
    email: "sekolahquranparasahabat@gmail.com",
    operatingHours: "Senin - Sabtu: 07.30 - 11.30 WIB",
    googleMapsEmbedUrl: "https://maps.google.com/maps?q=Kampung+Baru+Muara+Tembesi+Batang+Hari+Jambi&t=&z=14&ie=UTF8&iwloc=&output=embed",
    
    instagram: "@tkquranparasahabat",
    facebook: "TK Qur'an Para Sahabat Kampung Baru",
    youtube: "TK Quran Para Sahabat Official",
    tiktok: "@tkquranparasahabat",
    
    primaryColor: "#065f46", // Deep Emerald
    secondaryColor: "#d97706", // Amber Gold
    accentColor: "#059669", // Mint / Lush green
    logoUrl: "/logo-parasahabat.svg",
    faviconUrl: "/favicon.svg",
    
    history: "TK Qur'an Para Sahabat Kampung Baru didirikan dengan niat mulia mencetak generasi anak usia dini yang memiliki kedekatan hati dengan Al-Qur'an sejak langkah pertama pendidikannya. Berlokasi strategis di Desa Kampung Baru, Kec. Muara Tembesi, Batang Hari, sekolah ini mengintegrasikan pendidikan tahfizh qur'an, adab nabawiyah, serta kurikulum PAUD aktif yang menggembirakan bagi dunia anak.",
    profileText: "Lembaga pendidikan Islam usia dini yang berfokus pada tahfizh Al-Qur'an bertahap (metode talaqqi ramah anak), pembentukan adab, kemandirian karakter, dan stimulasi motorik-kognitif yang holistik.",
    vision: "Terwujudnya generasi Qur'ani yang berakhlak mulia, cerdas, beradab, dan mandiri sejak usia dini.",
    mission: [
      "Menumbuhkan rasa cinta kepada Allah SWT, Rasulullah SAW, dan Al-Qur'an sejak dini.",
      "Menyelenggarakan pembelajaran Tahfizh dan Tahsin Al-Qur'an yang bertahap, mudah, dan menyenangkan.",
      "Membiasakan akhlak mulia dan adab Islami dalam kehidupan sehari-hari.",
      "Melatih pembiasaan ibadah dasar (wudhu, shalat, doa harian, dzikir) dengan tertib.",
      "Mengembangkan potensi anak melalui aktivitas bermain, eksplorasi sains kreatif, dan motorik yang seimbang."
    ],
    goals: [
      "Anak mampu membaca Al-Qur'an dengan kaidah dasar yang benar.",
      "Anak memiliki hafalan surat-surat pendek Juz 30 sesuai capaian perkembangan usia.",
      "Anak terbiasa mengucapkan kalimat thayyibah, doa harian, dan adab keseharian.",
      "Anak siap memasuki jenjang Sekolah Dasar dengan kemandirian sosial dan mental yang kuat."
    ],
    headmasterName: "Ustadzah Eka Lusiana, S.Pd., C,EQT.",
    headmasterTitle: "Kepala Sekolah TK Qur'an Para Sahabat",
    headmasterWelcome: "Assalamu'alaikum Warahmatullahi Wabarakatuh. Selamat datang di portal resmi TK Qur'an Para Sahabat Kampung Baru. Kami meyakini bahwa usia dini adalah masa emas (golden age) untuk menanamkan benih cinta Al-Qur'an dan keteladanan akhlak. Dengan bimbingan penuh kasih sayang, para asatidz siap mendampingi ananda bertumbuh menjadi anak shalih-shalihah penyejuk hati orang tua.",
    headmasterPhoto: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80",
    legalityNpsn: "NPSN: Tersedia Resmi",
    legalityFoundation: "Yayasan Para Sahabat Qur'ani",
    legalityDecree: "Izin Operasional Dinas Pendidikan Kab. Batang Hari",
    
    academicYear: "2025/2026",
    ppdbStatus: "BUKA",
    ppdbQuota: 40,
    ppdbRegisteredCount: 26,
    ppdbFeeRegistration: 150000,
    ppdbFeeMonthly: 125000,
    ppdbRequirements: [
      "Mengisi formulir pendaftaran daring / luring",
      "Fotokopi Akta Kelahiran anak (2 lembar)",
      "Fotokopi Kartu Keluarga (KK) (2 lembar)",
      "Fotokopi KTP kedua orang tua / wali",
      "Pas foto 3x4 berwarna (4 lembar)",
      "Usia minimal 3.5 - 6 tahun pada tahun ajaran berjalan"
    ],
    ppdbStages: [
      { step: 1, title: "Pendaftaran Online / Offline", desc: "Mengisi data calon siswa secara lengkap melalui web atau datang langsung." },
      { step: 2, title: "Observasi & Pemetaan Anak", desc: "Sesi ramah anak untuk mengenal kebiasaan dan kesiapan ananda tanpa ujian yang menegangkan." },
      { step: 3, title: "Pengumuman & Daftar Ulang", desc: "Konfirmasi penerimaan dan penyelesaian berkas administrasi serta seragam." },
      { step: 4, title: "Orientasi Siswa & Orang Tua", desc: "Pengenalan lingkungan sekolah, guru kelas, serta kurikulum bersama Ayah dan Bunda." }
    ],
    ppdbFacilities: [
      "Ruang kelas ber-AC nyaman & bersih",
      "Alat Peraga Edukatif (APE) Islami lengkap",
      "Area bermain outdoor aman & teduh",
      "Mushalla & Pojok Baca Qur'ani",
      "Perlengkapan shalat & Al-Qur'an anak",
      "Pendampingan rasio guru:siswa yang ideal (1:8)"
    ],
    
    announcementActive: true,
    announcementText: "📢 PPDB Tahun Ajaran 2025/2026 Gelombang 1 Telah Dibuka! Kuota terbatas 40 santri. Dapatkan souvenir kit eksklusif.",
    announcementLink: "#ppdb"
  },
  programs: [
    {
      id: 'prog-1',
      title: "Tahfizh Al-Qur'an Usia Dini",
      slug: 'tahfizh-quran',
      category: 'quran',
      iconName: 'BookOpen',
      ageGroup: '3.5 - 6 Tahun',
      shortDesc: "Program hafalan Juz 'Amma bertahap dengan metode talaqqi audio-visual dan murajaah menyenangkan.",
      fullDesc: "Membimbing ananda menghafal surat-surat pendek Juz 30 melalui ritme ketukan dan nada ramah anak tanpa paksaan.",
      objectives: ["Mengenal dan mencintai ayat Al-Qur'an", "Hafal surat pendek Juz 30", "Makharijul huruf yang fasih"],
      order: 1,
      isActive: true
    },
    {
      id: 'prog-2',
      title: "Tahsin & Tilawah Dasar",
      slug: 'tahsin-tilawah',
      category: 'quran',
      iconName: 'Sparkles',
      ageGroup: '4 - 6 Tahun',
      shortDesc: "Pengenalan huruf hijaiyah berharakat, tajwid dasar, dan makhraj yang benar dengan kartu peraga warna.",
      fullDesc: "Metode membaca praktis yang memudahkan anak membaca lafadz Al-Qur'an secara bertahap dan percaya diri.",
      objectives: ["Mengenal 28 huruf hijaiyah bersambung", "Membaca kata bersuara mad", "Pelafalan tajwid dasar"],
      order: 2,
      isActive: true
    },
    {
      id: 'prog-3',
      title: "Pendidikan Adab Nabawiyah",
      slug: 'adab-islami',
      category: 'adab',
      iconName: 'HeartHandshake',
      ageGroup: '3.5 - 6 Tahun',
      shortDesc: "Penanaman adab kepada Allah, Rasulullah, orang tua, guru, kawan, adab makan, dan adab berbicara.",
      fullDesc: "Menumbuhkan akhlak karimah melalui keteladanan harian di sekolah dan buku mutaba'ah adab keluarga.",
      objectives: ["Santun berbicara", "Menghormati orang tua dan guru", "Berbagi dan tolong-menolong"],
      order: 3,
      isActive: true
    },
    {
      id: 'prog-4',
      title: "Pembiasaan Ibadah Praktis",
      slug: 'pembiasaan-ibadah',
      category: 'adab',
      iconName: 'Sun',
      ageGroup: '3.5 - 6 Tahun',
      shortDesc: "Praktik wudhu mandiri, shalat dhuha berjamaah, dzikir pagi ceria, dan doa harian sehari-hari.",
      fullDesc: "Menjadikan shalat dan doa sebagai kebutuhan yang dicintai anak secara natural tanpa paksaan.",
      objectives: ["Tata cara wudhu tertib", "Gerakan dan bacaan shalat dasar", "Hafal 20+ doa harian"],
      order: 4,
      isActive: true
    },
    {
      id: 'prog-5',
      title: "Bahasa Arab Dasar Anak",
      slug: 'bahasa-arab',
      category: 'akademik',
      iconName: 'Languages',
      ageGroup: '4 - 6 Tahun',
      shortDesc: "Kosakata tematik (anggota tubuh, warna, keluarga, hewan) melalui lagu dan dongeng interaktif.",
      fullDesc: "Mengenalkan bahasa Al-Qur'an secara visual dan ekspresif agar anak terbiasa mendengar ujaran Arab.",
      objectives: ["Mengenal 50+ mufrodat", "Menyanyi lagu Islami berbahasa Arab", "Percakapan sapaan sederhana"],
      order: 5,
      isActive: true
    },
    {
      id: 'prog-6',
      title: "Kreativitas & Seni Islami",
      slug: 'kreativitas',
      category: 'kreativitas',
      iconName: 'Palette',
      ageGroup: '3.5 - 6 Tahun',
      shortDesc: "Mewarnai kaligrafi ceria, melipat origami tematik, melukis dengan spons, dan kerajinan tangan edukatif.",
      fullDesc: "Menyalurkan imajinasi dan melatih motorik halus anak melalui ragam media seni ramah anak.",
      objectives: ["Stimulasi motorik halus", "Ekspresi warna estetis", "Kerapian dan fokus"],
      order: 6,
      isActive: true
    },
    {
      id: 'prog-7',
      title: "Sains & Eksplorasi Cilik",
      slug: 'sains-anak',
      category: 'akademik',
      iconName: 'Compass',
      ageGroup: '4 - 6 Tahun',
      shortDesc: "Eksperimen sains sederhana (air, tanaman, udara, magnet) yang mengagumi ciptaan Allah SWT.",
      fullDesc: "Membangun rasa ingin tahu (curiosity) dan kemampuan berpikir logis sejak usia dini.",
      objectives: ["Mengenal fenomena alam ciptaan Allah", "Mengamati sebab-akibat sederhana", "Mencintai lingkungan"],
      order: 7,
      isActive: true
    },
    {
      id: 'prog-8',
      title: "Literasi & Numerasi Ceria",
      slug: 'literasi-numerasi',
      category: 'akademik',
      iconName: 'GraduationCap',
      ageGroup: '4 - 6 Tahun',
      shortDesc: "Fondasi calistung ramah anak tanpa tekanan (reading readiness, konsep berhitung dengan balok).",
      fullDesc: "Mempersiapkan kematangan kognitif ananda untuk melangkah ke jenjang Sekolah Dasar.",
      objectives: ["Mengenal huruf latin & bunyi fonik", "Konsep angka & kuantitas benda", "Kesiapan masuk SD"],
      order: 8,
      isActive: true
    },
    {
      id: 'prog-9',
      title: "Outdoor Learning & Fun Sport",
      slug: 'outdoor-learning',
      category: 'motorik',
      iconName: 'TreePine',
      ageGroup: '3.5 - 6 Tahun',
      shortDesc: "Senam ceria, outbound cilik, berkebun, manasik haji anak, dan renang islami berkala.",
      fullDesc: "Mengoptimalkan perkembangan fisik motorik kasar, keberanian, dan sosialisasi di alam terbuka.",
      objectives: ["Kelincahan & keseimbangan fisik", "Keberanian & kerjasama kelompok", "Kesehatan jasmani"],
      order: 9,
      isActive: true
    }
  ],
  tahfizh: [
    {
      id: 'tahfizh-1',
      title: "Tahfizh Balita & Kelompok A (Usia 3.5 - 4.5 Tahun)",
      targetLevel: "Pengenalan & Juz 30 Awal",
      targetSurahs: ["Al-Fatihah", "An-Naas", "Al-Falaq", "Al-Ikhlas", "Al-Lahab", "An-Nashr", "Al-Kafirun", "Al-Kautsar"],
      dailyMethods: ["Talaqqi Nada Ramah Anak (3x sehari)", "Mendengar murottal saat istirahat & bermain", "Reward stiker bintang santri"],
      schedule: "Senin s/d Kamis, Pukul 08.00 - 08.45 WIB",
      description: "Fokus pada pembiasaan telinga mendengar ayat Al-Qur'an, menirukan artikulasi ustadzah dengan gembira, dan penguatan hafalan pendek.",
      journeySteps: [
        { step: 1, label: "Mendengar (Sima'i)", description: "Mendengarkan lantunan ayat dengan makhraj jelas dari Ustadz/Ustadzah.", icon: "Ear" },
        { step: 2, label: "Menirukan (Talaqqi)", description: "Menirukan lafadz ayat berulang-ulang bersama teman sekelas.", icon: "MessageSquare" },
        { step: 3, label: "Menghafal (Hifdz)", description: "Menyimpan ayat dalam memori melalui lagu dan ketukan berirama.", icon: "Brain" },
        { step: 4, label: "Murajaah (Pengulangan)", description: "Mengulang hafalan surat kemarin sebelum memulai ayat baru.", icon: "RotateCcw" },
        { step: 5, label: "Evaluasi Ramah Anak", description: "Menyimak hafalan santri secara privat dengan senyuman dan apresiasi.", icon: "CheckCircle2" },
        { step: 6, label: "Apresiasi & Bintang", description: "Pemberian mahkota/bintang mutaba'ah untuk memotivasi ananda.", icon: "Award" }
      ],
      order: 1,
      isActive: true
    },
    {
      id: 'tahfizh-2',
      title: "Tahfizh Mandiri Kelompok B (Usia 5 - 6 Tahun)",
      targetLevel: "Juz 30 Lanjutan (Surat Pendek Menengah)",
      targetSurahs: ["Al-Ma'un", "Quraisy", "Al-Fil", "Al-Humazah", "Al-'Ashr", "At-Takatsur", "Al-Qari'ah", "Al-'Adiyat", "Al-Zalzalah", "Al-Bayyinah", "Al-Qadr", "At-Tin", "Asy-Syarh", "Ad-Dhuha"],
      dailyMethods: ["Talaqqi Mandiri", "Sambung Ayat Berkelompok", "Tasmi' Cilik Mingguan", "Buku Mutaba'ah Wali Santri"],
      schedule: "Senin s/d Jumat, Pukul 08.00 - 09.00 WIB",
      description: "Meningkatkan kualitas makhraj, kelancaran murajaah, dan kepercayaan diri ananda tampil membaca Al-Qur'an di depan umum.",
      journeySteps: [
        { step: 1, label: "Mendengar (Sima'i)", description: "Memperhatikan panjang-pendek tajwid dari guru.", icon: "Ear" },
        { step: 2, label: "Menirukan (Talaqqi)", description: "Melafalkan ayat dengan intonasi tartil yang benar.", icon: "MessageSquare" },
        { step: 3, label: "Menghafal (Hifdz)", description: "Menghubungkan antar ayat secara berurutan dan kokoh.", icon: "Brain" },
        { step: 4, label: "Murajaah (Pengulangan)", description: "Tadarus sambung ayat dan murajaah bersama wali santri di rumah.", icon: "RotateCcw" },
        { step: 5, label: "Evaluasi Mingguan", description: "Setoran rutin hafalan kepada Ustadzah koordinator Tahfizh.", icon: "CheckCircle2" },
        { step: 6, label: "Apresiasi Wisuda Cilik", description: "Penyematan selempang tahfizh cilik dan sertifikat prestasi.", icon: "Award" }
      ],
      order: 2,
      isActive: true
    }
  ],
  teachers: [
    {
      id: 'teach-1',
      name: "Ustadz Ilyas Hasim Yusuf, S.Pd., C,EQT.",
      role: "Admin & Pembina Tahfizh",
      specialty: "Metodologi Tahfizh Al-Qur'an & Pendidikan Karakter EQT",
      education: "S1 Pendidikan Islam & Certified Emotional Quran Trainer",
      bio: "Berpengalaman membina pendidikan Qur'ani dan metode pembelajaran tahfizh anak usia dini yang berpusat pada kasih sayang dan penanaman adab.",
      photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      phone: "081261757985",
      order: 1,
      isActive: true
    },
    {
      id: 'teach-2',
      name: "Ustadzah Eka Lusiana, S.Pd., C,EQT.",
      role: "Kepala Sekolah & Koordinator PPDB",
      specialty: "Manajemen PAUD Islami & Kurikulum Anak Usia Dini",
      education: "S1 Pendidikan Guru PAUD",
      bio: "Berdedikasi dalam menciptakan ekosistem sekolah ramah anak yang menyenangkan, aman, dan mendidik ananda dengan keteladanan penuh kesabaran.",
      photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      phone: "085840829386",
      order: 2,
      isActive: true
    },
    {
      id: 'teach-3',
      name: "Ustadzah Siti Fatimah, S.Pd.I",
      role: "Guru Kelas Kelompok B & Pembimbing Tahsin",
      specialty: "Tahsin Tajwid Dasar & Tilawah Anak",
      education: "S1 Pendidikan Agama Islam",
      bio: "Fokus pada penguasaan makharijul huruf hijaiyah dan melatih kebiasaan shalat berjamaah bagi santri.",
      photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      phone: "085840829386",
      order: 3,
      isActive: true
    },
    {
      id: 'teach-4',
      name: "Ustadzah Nurul Hidayah, S.Pd",
      role: "Guru Kelas Kelompok A & Kreativitas",
      specialty: "Pengembangan Motorik & Seni Edukasi Islami",
      education: "S1 Pendidikan Anak Usia Dini",
      bio: "Ahli dalam permainan edukatif, mendongeng kisah para nabi & sahabat, serta menumbuhkan motorik halus anak.",
      photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
      phone: "085840829386",
      order: 4,
      isActive: true
    }
  ],
  gallery: [
    {
      id: 'gal-1',
      title: "Sesi Talaqqi Tahfizh Ceria Pagi Hari",
      caption: "Ananda santri mendengarkan dan melafalkan ayat Al-Qur'an bersama ustadzah dengan penuh antusias.",
      category: "Tahfizh",
      imageUrl: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
      date: "2025-02-15",
      isFeatured: true,
      order: 1
    },
    {
      id: 'gal-2',
      title: "Praktik Wudhu Mandiri & Tertib",
      caption: "Pembiasaan wudhu mandiri langkah demi langkah agar menjadi kebiasaan suci sejak usia dini.",
      category: "Ibadah",
      imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80",
      date: "2025-02-10",
      isFeatured: true,
      order: 2
    },
    {
      id: 'gal-3',
      title: "Simulasi Shalat Dhuha Berjamaah",
      caption: "Mengenalkan saf shalat, gerakan ruku' dan sujud dengan bimbingan ustadz di mushalla sekolah.",
      category: "Ibadah",
      imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      date: "2025-01-28",
      isFeatured: true,
      order: 3
    },
    {
      id: 'gal-4',
      title: "Aktivitas Sains Cilik Eksplorasi Tanaman",
      caption: "Santri mengamati biji tanaman tumbuh dan menyiram tanaman sebagai bentuk kepedulian ciptaan Allah.",
      category: "Pembelajaran",
      imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      date: "2025-01-20",
      isFeatured: false,
      order: 4
    },
    {
      id: 'gal-5',
      title: "Senam Ceria & Outing Class Alam Terbuka",
      caption: "Melatih ketangkasan fisik, kebersamaan, dan kebahagiaan anak di lingkungan luar kelas.",
      category: "Outdoor",
      imageUrl: "https://images.unsplash.com/photo-1596464716127-f2a829822391?auto=format&fit=crop&w=800&q=80",
      date: "2025-01-14",
      isFeatured: true,
      order: 5
    },
    {
      id: 'gal-6',
      title: "Kreasi Mewarnai Kaligrafi Huruf Hijaiyah",
      caption: "Mengasah motorik halus dan pengenalan huruf Al-Qur'an secara visual yang indah.",
      category: "Kreativitas",
      imageUrl: "https://images.unsplash.com/photo-1560785496-3c9d27877182?auto=format&fit=crop&w=800&q=80",
      date: "2025-01-08",
      isFeatured: false,
      order: 6
    },
    {
      id: 'gal-7',
      title: "Penerimaan Mahkota Bintang Hafizh Cilik",
      caption: "Apresiasi mingguan untuk santri yang tekun murajaah dan beradab santun kepada kawan.",
      category: "Tahfizh",
      imageUrl: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=800&q=80",
      date: "2024-12-20",
      isFeatured: true,
      order: 7
    },
    {
      id: 'gal-8',
      title: "Pojok Informasi & Pendaftaran PPDB",
      caption: "Pelayanan ramah bagi calon wali santri yang berkonsultasi mengenai program TK Qur'an Para Sahabat.",
      category: "PPDB",
      imageUrl: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=800&q=80",
      date: "2024-12-15",
      isFeatured: false,
      order: 8
    }
  ],
  articles: [
    {
      id: 'art-1',
      title: "Tips Mendampingi Anak Menghafal Al-Qur'an di Rumah Tanpa Memaksa",
      slug: 'tips-mendampingi-anak-menghafal-quran-di-rumah',
      category: "Parenting",
      featuredImage: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80",
      excerpt: "Membangun kecintaan anak pada Al-Qur'an dimulai dari keteladanan orang tua, suasana rumah yang hangat, dan metode talaqqi bernada santai.",
      content: `Menumbuhkan cinta Al-Qur'an pada anak usia 3 hingga 6 tahun bukanlah tentang memaksakan target juz, melainkan menanamkan benih kerinduan di hatinya.

Berikut 5 langkah praktis Ayah dan Bunda di rumah:
1. **Putarkan Murottal di Waktu Santai**: Biasakan suara merdu Al-Qur'an menemani saat bangun tidur atau menjelang istirahat malam.
2. **Ayah & Bunda Ikut Membaca**: Anak adalah peniru ulung. Ketika melihat orang tuanya bahagia berinteraksi dengan mushaf, anak akan otomatis mencontohnya.
3. **Gunakan Metode Talaqqi Bernada**: Anak-anak menyukai nada dan irama. Ucapkan satu ayat pendek dengan intonasi ceria, lalu ajak ananda menirukannya seperti bermain kata.
4. **Beri Apresiasi yang Bermakna**: Apresiasi usaha anak, bukan semata hasilnya. Katakan, 'Masya Allah, Allah sayang sekali pada anak yang rajin membaca surat An-Naas'.
5. **Jadikan Al-Qur'an Teman Dekat**: Jangan gunakan Al-Qur'an sebagai ancaman atau hukuman, melainkan sebagai sumber cahaya dan kebahagiaan keluarga.`,
      author: "Ustadz Ilyas Hasim Yusuf, S.Pd., C.EQT",
      publishedDate: "2025-02-18",
      readTimeMinutes: 4,
      seoTitle: "Tips Mendampingi Anak Menghafal Al-Qur'an di Rumah | TK Qur'an Para Sahabat",
      metaDescription: "Panduan praktis bagi orang tua dalam menumbuhkan kecintaan Al-Qur'an dan hafalan juz amma pada anak usia dini tanpa tekanan.",
      focusKeyword: "anak menghafal quran tanpa memaksa",
      isPublished: true
    },
    {
      id: 'art-2',
      title: "Pentingnya Menanamkan Adab Sebelum Ilmu Sejak Usia Emas (Golden Age)",
      slug: 'pentingnya-menanamkan-adab-sebelum-ilmu-sejak-dini',
      category: "Pendidikan Anak",
      featuredImage: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80",
      excerpt: "Para ulama salaf senantiasa mendahulukan pendidikan adab sebelum mempelajari ilmu pengetahuan. Mengapa ini krusial bagi anak TK?",
      content: `Imam Malik rahimahullah berpesan kepada seorang pemuda Quraisy: *'Pelajarilah adab sebelum engkau mempelajari ilmu.'*

Di TK Qur'an Para Sahabat Kampung Baru, pendidikan adab merupakan pilar pondasi utama sebelum materi akademik lainnya:

- **Adab Berbicara**: Mengucapkan tolong, maaf, terima kasih, dan membiasakan salam.
- **Adab Makan & Minum**: Duduk tertib, menggunakan tangan kanan, dan membaca basmalah.
- **Adab kepada Orang Tua & Guru**: Menatap dengan hormat, mendengarkan saat diajak bicara, dan mencium tangan dengan santun.
- **Adab kepada Teman**: Berbagi mainan, tidak mengganggu, dan saling menolong ketika ada kawan yang kesulitan.

Dengan adab yang kokoh, ananda akan tumbuh menjadi pribadi yang tidak hanya pintar secara intelektual, namun juga berhati lembut dan disukai banyak orang.`,
      author: "Ustadzah Eka Lusiana",
      publishedDate: "2025-02-12",
      readTimeMinutes: 5,
      seoTitle: "Menanamkan Adab Sebelum Ilmu Sejak Usia Dini | TK Qur'an Kampung Baru",
      metaDescription: "Mengenal pentingnya pendidikan adab islami bagi anak usia dini di TK Qur'an Para Sahabat Kampung Baru Muara Tembesi.",
      focusKeyword: "adab anak usia dini islami",
      isPublished: true
    },
    {
      id: 'art-3',
      title: "Informasi Lengkap PPDB TK Qur'an Para Sahabat Tahun Ajaran 2025/2026",
      slug: 'informasi-lengkap-ppdb-tk-quran-para-sahabat-2025-2026',
      category: "PPDB",
      featuredImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      excerpt: "Penerimaan Peserta Didik Baru telah resmi dibuka. Ketahui alur pendaftaran, persyaratan berkas, fasilitas sekolah, dan kuota penerimaan.",
      content: `Penerimaan Peserta Didik Baru (PPDB) TK Qur'an Para Sahabat Kampung Baru untuk Tahun Ajaran 2025/2026 kini telah resmi dibuka.

Kami menyambut Ayah dan Bunda yang menginginkan putra-putrinya bertumbuh dalam lingkungan Qur'ani yang sejuk, ramah anak, dan berkualitas di wilayah Kampung Baru, Muara Tembesi, Batang Hari, Jambi.

**Tahapan Pendaftaran:**
1. Mengisi formulir online di website resmi ini pada menu PPDB.
2. Konfirmasi otomatis via WhatsApp kepada Ustadzah Eka Lusiana (085840829386).
3. Jadwal observasi ceria & penyerahan kelengkapan berkas.
4. Pengumuman penerimaan dan orientasi santri baru.

Segera daftarkan ananda karena kuota kelas terbatas untuk menjaga rasio guru dan murid yang ideal!`,
      author: "Admin PPDB",
      publishedDate: "2025-02-01",
      readTimeMinutes: 3,
      seoTitle: "Info PPDB TK Qur'an Para Sahabat Kampung Baru 2025/2026",
      metaDescription: "Daftar PPDB TK Qur'an Para Sahabat Kampung Baru Muara Tembesi Batang Hari Jambi. Kuota terbatas 40 santri.",
      focusKeyword: "PPDB TK Quran Kampung Baru Muara Tembesi",
      isPublished: true
    }
  ],
  ppdb: [
    {
      id: 'ppdb-1',
      registrationNumber: "PPDB-2025-001",
      childFullName: "Muhammad Al-Fatih Pratama",
      childNickname: "Fatih",
      gender: "Laki-laki",
      birthPlace: "Muara Tembesi",
      birthDate: "2020-05-14",
      fatherName: "Ahmad Pratama, S.E.",
      fatherOccupation: "Wiraswasta",
      motherName: "Rina Marlina, S.Pd.",
      motherOccupation: "Guru",
      parentWhatsapp: "081234567890",
      homeAddress: "RT 03 Desa Kampung Baru, Muara Tembesi",
      previousSchool: "Belum Pernah",
      notes: "Sangat antusias belajar huruf hijaiyah dan menyukai menggambar.",
      programChoice: "Kelompok A (Usia 4-5 Tahun)",
      status: "Diterima",
      paymentStatus: "Lunas",
      createdAt: "2025-02-10T08:30:00Z",
      updatedAt: "2025-02-11T10:00:00Z"
    },
    {
      id: 'ppdb-2',
      registrationNumber: "PPDB-2025-002",
      childFullName: "Aisyah Zahira Azzahra",
      childNickname: "Aisyah",
      gender: "Perempuan",
      birthPlace: "Muara Tembesi",
      birthDate: "2019-11-20",
      fatherName: "Budi Santoso",
      fatherOccupation: "Karyawan Swasta",
      motherName: "Siti Rahmawati",
      motherOccupation: "Ibu Rumah Tangga",
      parentWhatsapp: "082345678901",
      homeAddress: "RT 05 Desa Kampung Baru",
      previousSchool: "PAUD Melati",
      notes: "Sudah hafal surat Al-Fatihah dan An-Naas di rumah.",
      programChoice: "Kelompok B (Usia 5-6 Tahun)",
      status: "Lulus Berkas",
      paymentStatus: "Menunggu Konfirmasi",
      createdAt: "2025-02-14T09:15:00Z",
      updatedAt: "2025-02-14T09:30:00Z"
    }
  ],
  testimonials: [
    {
      id: 'testi-1',
      parentName: "Bunda Rina Marlina",
      childName: "Ananda Fatih (Kelompok A)",
      roleDescription: "Wali Santri Kelompok A",
      photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80",
      content: "Alhamdulillah sejak bersekolah di TK Qur'an Para Sahabat, Fatih jadi terbiasa berdoa sebelum makan dan suka melantunkan surat-surat pendek sendiri di rumah. Guru-gurunya sangat sabar dan penuh kasih sayang.",
      rating: 5,
      isPublished: true,
      createdAt: "2025-02-05"
    },
    {
      id: 'testi-2',
      parentName: "Ayah Hendra Saputra",
      childName: "Ananda Salman (Kelompok B)",
      roleDescription: "Wali Santri Kelompok B",
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      content: "Lingkungan belajarnya sangat islami dan ramah anak. Kami orang tua selalu mendapat laporan perkembangan hafalan ananda secara teratur. Terima kasih kepada Ustadz Ilyas dan Ustadzah Eka atas bimbingannya.",
      rating: 5,
      isPublished: true,
      createdAt: "2025-01-20"
    },
    {
      id: 'testi-3',
      parentName: "Bunda Dewi Sartika",
      childName: "Ananda Nayla (Kelompok A)",
      roleDescription: "Wali Santri Kelompok A",
      photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      content: "Anak saya dulu pemalu sekali, tapi setelah belajar di sini jadi mandiri, percaya diri, dan selalu senang setiap kali diajak berangkat ke sekolah.",
      rating: 5,
      isPublished: true,
      createdAt: "2025-01-15"
    }
  ],
  faqs: [
    {
      id: 'faq-1',
      question: "Berapa batas usia anak untuk mendaftar di TK Qur'an Para Sahabat?",
      answer: "Usia penerimaan santri dibagi menjadi dua kelompok: Kelompok A (usia 3.5 - 4.5 tahun) dan Kelompok B (usia 5 - 6 tahun) pada saat tahun ajaran baru dimulai.",
      category: "PPDB",
      order: 1,
      isActive: true
    },
    {
      id: 'faq-2',
      question: "Bagaimana metode pembelajaran tahfizh Al-Qur'an untuk anak usia dini?",
      answer: "Kami menggunakan metode Talaqqi yang dipadukan dengan irama ketukan ceria dan media visual ramah anak. Anak tidak dipaksa membaca teks berat, melainkan dibiasakan mendengar, menirukan artikulasi ustadzah, dan murajaah bersama secara menggembirakan.",
      category: "Kurikulum & Tahfizh",
      order: 2,
      isActive: true
    },
    {
      id: 'faq-3',
      question: "Apakah ada tes seleksi yang ketat saat pendaftaran?",
      answer: "Tidak ada tes tertulis yang menegangkan. Kami hanya mengadakan sesi 'Observasi Ramah Anak' dalam suasana bermain santai untuk memetakan kesiapan motorik, sosial, dan kemampuan awal ananda.",
      category: "PPDB",
      order: 3,
      isActive: true
    },
    {
      id: 'faq-4',
      question: "Berapa jam kegiatan belajar mengajar setiap harinya?",
      answer: "Kegiatan sekolah berlangsung hari Senin hingga Sabtu mulai pukul 07.30 WIB sampai pukul 11.30 WIB. Jadwal meliputi shalat dhuha, tahfizh pagi, snack time beradab, pembelajaran tematik aktif, dan permainan outdoor.",
      category: "Keseharian & Makanan",
      order: 4,
      isActive: true
    },
    {
      id: 'faq-5',
      question: "Bagaimana rincian pembayaran biaya pendaftaran & seragam?",
      answer: "Biaya pendaftaran sebesar Rp 150.000 (sudah termasuk formulir, observasi & map). Biaya perlengkapan seragam dan SPP bulanan dapat dicicil atau dibayarkan melalui transfer bank resmi sekolah (BSI, BRI, BCA, Mandiri) maupun tunai di kantor tata usaha.",
      category: "Fasilitas & Biaya",
      order: 5,
      isActive: true
    }
  ],
  schedules: [
    {
      id: 'sch-1',
      title: "Pembukaan PPDB Gelombang 1",
      category: "Akademik",
      date: "01 Februari - 30 April 2025",
      time: "08.00 - 12.00 WIB",
      location: "Kantor Sekolah & Online Website",
      description: "Pendaftaran siswa baru dengan fasilitas formulir dan kuota terbatas 40 santri.",
      isUpcoming: true
    },
    {
      id: 'sch-2',
      title: "Parenting Gathering & Sinergi Wali Murid",
      category: "Parenting",
      date: "15 Maret 2025",
      time: "09.00 - 11.30 WIB",
      location: "Aula TK Qur'an Para Sahabat",
      description: "Seminar parenting 'Menumbuhkan Generasi Qur'ani di Era Digital' bersama Ustadz Ilyas Hasim Yusuf, S.Pd., C.EQT.",
      isUpcoming: true
    },
    {
      id: 'sch-3',
      title: "Praktik Manasik Haji Cilik",
      category: "Kegiatan Anak",
      date: "10 Mei 2025",
      time: "07.30 - 11.00 WIB",
      location: "Halaman Utama Sekolah",
      description: "Pengenalan rukun haji, thawaf, sa'i, dan wukuf mini dengan seragam ihram putih.",
      isUpcoming: true
    },
    {
      id: 'sch-4',
      title: "Wisuda Tahfizh Cilik & Pelepasan Santri",
      category: "Tahfizh",
      date: "21 Juni 2025",
      time: "08.30 - 12.00 WIB",
      location: "Gedung Pertemuan Kampung Baru",
      description: "Pentas seni Islami, tasmi' hafalan Al-Qur'an, dan penyematan selempang tahfizh santri.",
      isUpcoming: true
    }
  ],
  bankAccounts: [
    {
      id: 'bank-1',
      bankName: "Bank Syariah Indonesia (BSI)",
      accountNumber: "7234567890",
      accountHolder: "TK QURAN PARA SAHABAT",
      instructions: "Transfer via ATM, BSI Mobile, atau teller dengan mencantumkan nama anak pada berita transfer."
    },
    {
      id: 'bank-2',
      bankName: "Bank Rakyat Indonesia (BRI)",
      accountNumber: "0123-01-098765-50-8",
      accountHolder: "YAYASAN PARA SAHABAT QURANI",
      instructions: "Transfer via BRImo atau ATM. Simpan bukti transfer untuk konfirmasi otomatis ke WA admin."
    },
    {
      id: 'bank-3',
      bankName: "Bank Central Asia (BCA)",
      accountNumber: "8415263748",
      accountHolder: "EKA LUSIANA",
      instructions: "Transfer via BCA Mobile atau MyBCA. Harap konfirmasi bukti transfer setelah pembayaran."
    },
    {
      id: 'bank-4',
      bankName: "QRIS Nasional (Semua Bank & E-Wallet)",
      accountNumber: "NMID: ID1020304050607",
      accountHolder: "TK QURAN PARA SAHABAT KAMPUNG BARU",
      instructions: "Scan kode QRIS menggunakan GoPay, OVO, Dana, ShopeePay, atau Mobile Banking.",
      isQris: true
    }
  ],
  students: [
    {
      id: 'stud-1',
      studentId: "STU-2024-001",
      nis: "2024001",
      fullName: "Muhammad Al-Fatih Pratama",
      className: "Kelompok A (Abu Bakar Ash-Shiddiq)",
      currentJuz: "Juz 30",
      lastMemorizedSurah: "Surat Al-Lahab",
      lastMemorizedAyah: "Ayat 1-5 (Selesai)",
      totalSurahsMemorized: 7,
      targetSurahsTotal: 10,
      adabRating: 5,
      wuduPrayerRating: 5,
      socialSkillRating: 4,
      teacherNotes: "Masya Allah, Fatih sangat fokus saat talaqqi dan selalu mengucapkan terima kasih setelah dibantu guru.",
      updatedDate: "2025-02-24"
    },
    {
      id: 'stud-2',
      studentId: "STU-2024-002",
      nis: "2024002",
      fullName: "Aisyah Zahira Azzahra",
      className: "Kelompok B (Umar bin Khattab)",
      currentJuz: "Juz 30",
      lastMemorizedSurah: "Surat Al-Qari'ah",
      lastMemorizedAyah: "Ayat 1-11 (Lancar)",
      totalSurahsMemorized: 16,
      targetSurahsTotal: 20,
      adabRating: 5,
      wuduPrayerRating: 5,
      socialSkillRating: 5,
      teacherNotes: "Hafalan Aisyah sangat tartil dengan makhraj huruf yang jelas. Senang membantu teman merapikan buku.",
      updatedDate: "2025-02-25"
    },
    {
      id: 'stud-3',
      studentId: "STU-2024-003",
      nis: "2024003",
      fullName: "Zaid bin Haritsah Al-Ghifari",
      className: "Kelompok A (Abu Bakar Ash-Shiddiq)",
      currentJuz: "Juz 30",
      lastMemorizedSurah: "Surat Al-Kautsar",
      lastMemorizedAyah: "Ayat 1-3 (Selesai)",
      totalSurahsMemorized: 6,
      targetSurahsTotal: 10,
      adabRating: 4,
      wuduPrayerRating: 5,
      socialSkillRating: 5,
      teacherNotes: "Ananda Zaid sangat aktif dan ceria. Mulai terbiasa wudhu tanpa dibantu.",
      updatedDate: "2025-02-22"
    }
  ],
  users: [
    {
      id: 'usr-admin-1',
      username: "admin.tkkampungbaru",
      fullName: "Administrator Sekolah",
      email: "sekolahquranparasahabat@gmail.com",
      role: "admin",
      phone: "081261757985",
      isTwoFactorEnabled: false,
      lastLogin: new Date().toISOString(),
      passwordHash: defaultAdminHash,
      salt: defaultAdminSalt
    },
    {
      id: 'usr-editor-1',
      username: "editor.eka",
      fullName: "Ustadzah Eka Lusiana (Editor Konten)",
      email: "ekalusiana@parasahabat.sch.id",
      role: "editor",
      phone: "085840829386",
      isTwoFactorEnabled: false,
      lastLogin: new Date().toISOString(),
      passwordHash: defaultEditorHash,
      salt: defaultEditorSalt
    }
  ],
  seo: {
    googleSearchConsoleVerification: "google-site-verification=TKQuranParaSahabatVerificationCode2025",
    googleAnalyticsId: "G-TKQURAN2025",
    googleTagManagerId: "GTM-TKSAHABAT",
    defaultMetaTitle: "TK Qur'an Para Sahabat Kampung Baru | Sekolah Tahfizh & Karakter Usia Dini Muara Tembesi",
    defaultMetaDescription: "Website Resmi TK Qur'an Para Sahabat Kampung Baru, Kec. Muara Tembesi, Batang Hari, Jambi. Sekolah Islam ramah anak dengan keunggulan Tahfizh Al-Qur'an, pendidikan adab, dan pembiasaan ibadah.",
    defaultOgImage: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80",
    keywords: [
      "TK Qur'an Para Sahabat Kampung Baru",
      "TK Qur'an Kampung Baru",
      "TK Islam Kampung Baru",
      "TK Tahfizh Kampung Baru",
      "Sekolah Tahfizh Anak Kampung Baru",
      "TK Qur'an Muara Tembesi",
      "TK Islam Muara Tembesi",
      "TK Tahfizh Muara Tembesi",
      "TK Islam Batang Hari",
      "TK Qur'an Batang Hari",
      "Sekolah Islam Anak Batang Hari Jambi",
      "PAUD Islam Muara Tembesi",
      "PPDB TK Quran Muara Tembesi"
    ],
    localKeywords: [
      "Desa Kampung Baru",
      "Kecamatan Muara Tembesi",
      "Kabupaten Batang Hari",
      "Provinsi Jambi",
      "Jl. Lintas Tembesi Sarolangun"
    ],
    structuredDataEnabled: true
  },
  auditLogs: [
    {
      id: 'log-1',
      action: "SYSTEM_INITIALIZED",
      performedBy: "System Boot",
      targetResource: "Core Database",
      details: "Sistem CMS TK Qur'an Para Sahabat Kampung Baru berhasil diinisialisasi.",
      timestamp: new Date().toISOString(),
      ipAddress: "127.0.0.1"
    }
  ]
};

export class DatabaseManager {
  private data: DatabaseSchema;

  constructor() {
    this.ensureDataDir();
    this.data = this.loadDatabase();
  }

  private ensureDataDir() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  }

  private loadDatabase(): DatabaseSchema {
    try {
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf-8');
        return JSON.parse(raw);
      }
    } catch (e) {
      console.error("Error reading database file, resetting to initialData", e);
    }
    this.saveDatabase(initialData);
    return JSON.parse(JSON.stringify(initialData));
  }

  public saveDatabase(dataToSave?: DatabaseSchema) {
    try {
      if (dataToSave) {
        this.data = dataToSave;
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error("Failed to persist database file", e);
    }
  }

  public getData(): DatabaseSchema {
    return this.data;
  }

  public logAudit(action: string, performedBy: string, targetResource: string, details: string, ipAddress?: string) {
    const log: AuditLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      action,
      performedBy,
      targetResource,
      details,
      timestamp: new Date().toISOString(),
      ipAddress: ipAddress || '127.0.0.1'
    };
    this.data.auditLogs.unshift(log);
    if (this.data.auditLogs.length > 500) {
      this.data.auditLogs = this.data.auditLogs.slice(0, 500);
    }
    this.saveDatabase();
  }
}

export const dbManager = new DatabaseManager();
