import { Router, Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import { dbManager, verifyPassword, generateSalt, initialData } from './db.ts';
import type {
  PpdbApplication,
  TestimonialItem,
  ArticleItem,
  ProgramItem,
  TeacherItem,
  GalleryItem,
  TahfizhProgram,
  FaqItem,
  ScheduleEvent,
  BankAccount,
  StudentProgress,
  UserAccount
} from '../src/types/index.ts';

export const apiRouter = Router();

// In-memory active tokens
const activeSessions: Map<string, { userId: string; username: string; role: 'admin' | 'editor'; expiresAt: number }> = new Map();

// Rate limiting simple map for login
const loginAttempts: Map<string, { count: number; lockUntil: number }> = new Map();

function requireAuth(allowedRoles: ('admin' | 'editor')[] = ['admin', 'editor']) {
  return (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ success: false, message: 'Autentikasi diperlukan. Silakan login terlebih dahulu.' });
      return;
    }
    const token = authHeader.substring(7);
    const session = activeSessions.get(token);
    if (!session) {
      res.status(401).json({ success: false, message: 'Sesi telah kedaluwarsa atau tidak valid.' });
      return;
    }
    if (Date.now() > session.expiresAt) {
      activeSessions.delete(token);
      res.status(401).json({ success: false, message: 'Sesi Anda telah berakhir. Silakan login kembali.' });
      return;
    }
    if (!allowedRoles.includes(session.role)) {
      res.status(403).json({ success: false, message: 'Akses ditolak. Anda tidak memiliki izin untuk tindakan ini.' });
      return;
    }
    (req as any).user = session;
    next();
  };
}

// -------------------------------------------------------------
// PUBLIC ENDPOINTS
// -------------------------------------------------------------

apiRouter.get('/public/all', (req: Request, res: Response) => {
  const data = dbManager.getData();
  
  // Protect child privacy: do not return private ppdb applications or audit logs or users password data
  const publicData = {
    settings: data.settings,
    programs: data.programs.filter(p => p.isActive).sort((a, b) => a.order - b.order),
    tahfizh: data.tahfizh.filter(t => t.isActive).sort((a, b) => a.order - b.order),
    teachers: data.teachers.filter(t => t.isActive).sort((a, b) => a.order - b.order),
    gallery: data.gallery.sort((a, b) => a.order - b.order),
    articles: data.articles.filter(a => a.isPublished),
    testimonials: data.testimonials.filter(t => t.isPublished),
    faqs: data.faqs.filter(f => f.isActive).sort((a, b) => a.order - b.order),
    schedules: data.schedules,
    bankAccounts: data.bankAccounts,
    seo: data.seo,
    stats: {
      totalStudents: 40,
      totalTeachers: data.teachers.length,
      totalPrograms: data.programs.length,
      ppdbRegistered: data.ppdb.length + data.settings.ppdbRegisteredCount,
      tahfizhSurahTarget: 20
    }
  };
  
  res.json({ success: true, data: publicData });
});

// Student Progress portal for parents
apiRouter.get('/public/student-progress', (req: Request, res: Response) => {
  const query = (req.query.q as string || '').trim().toLowerCase();
  if (!query || query.length < 2) {
    res.status(400).json({ success: false, message: 'Masukkan minimal 2 karakter nama atau NIS ananda.' });
    return;
  }

  const data = dbManager.getData();
  const matched = data.students.filter(s => 
    s.nis.toLowerCase().includes(query) || 
    s.fullName.toLowerCase().includes(query)
  );

  if (matched.length === 0) {
    res.status(404).json({ success: false, message: 'Data santri tidak ditemukan. Pastikan NIS atau nama sudah sesuai.' });
    return;
  }

  res.json({ success: true, data: matched });
});

// Public PPDB Online Form Submission
apiRouter.post('/public/ppdb', (req: Request, res: Response) => {
  const {
    childFullName,
    childNickname,
    gender,
    birthPlace,
    birthDate,
    fatherName,
    fatherOccupation,
    motherName,
    motherOccupation,
    parentWhatsapp,
    homeAddress,
    previousSchool,
    notes,
    programChoice
  } = req.body;

  if (!childFullName || !gender || !birthPlace || !birthDate || !fatherName || !motherName || !parentWhatsapp || !homeAddress) {
    res.status(400).json({ success: false, message: 'Mohon lengkapi semua kolom wajib formulir PPDB.' });
    return;
  }

  const data = dbManager.getData();
  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(100 + Math.random() * 900);
  const regNumber = `PPDB-${year}-${(data.ppdb.length + 1).toString().padStart(3, '0')}-${randomSuffix}`;

  const newApp: PpdbApplication = {
    id: `ppdb-${Date.now()}`,
    registrationNumber: regNumber,
    childFullName: childFullName.trim(),
    childNickname: childNickname?.trim() || childFullName.trim().split(' ')[0],
    gender: gender === 'Perempuan' ? 'Perempuan' : 'Laki-laki',
    birthPlace: birthPlace.trim(),
    birthDate,
    fatherName: fatherName.trim(),
    fatherOccupation: fatherOccupation?.trim() || 'Wiraswasta / Lainnya',
    motherName: motherName.trim(),
    motherOccupation: motherOccupation?.trim() || 'Ibu Rumah Tangga / Lainnya',
    parentWhatsapp: parentWhatsapp.trim(),
    homeAddress: homeAddress.trim(),
    previousSchool: previousSchool?.trim() || 'Belum Ada',
    notes: notes?.trim() || '',
    programChoice: programChoice || 'Kelompok A (Usia 3.5 - 4.5 Tahun)',
    status: 'Menunggu Verifikasi',
    paymentStatus: 'Belum Bayar',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  data.ppdb.unshift(newApp);
  dbManager.saveDatabase();
  dbManager.logAudit('PPDB_SUBMITTED', 'Public Visitor', 'PPDB Application', `Pendaftaran baru ananda: ${newApp.childFullName} (${newApp.registrationNumber})`, req.ip);

  res.json({
    success: true,
    message: 'Pendaftaran berhasil dikirim. Tim sekolah akan menghubungi Ayah/Bunda.',
    data: newApp
  });
});

// Public Testimonial Submission
apiRouter.post('/public/testimonial', (req: Request, res: Response) => {
  const { parentName, childName, roleDescription, content, rating } = req.body;
  if (!parentName || !content) {
    res.status(400).json({ success: false, message: 'Nama dan ulasan testimoni wajib diisi.' });
    return;
  }

  const data = dbManager.getData();
  const newTestimonial: TestimonialItem = {
    id: `testi-${Date.now()}`,
    parentName: parentName.trim(),
    childName: childName?.trim() || '',
    roleDescription: roleDescription?.trim() || 'Wali Santri TK Qur\'an Para Sahabat',
    content: content.trim(),
    rating: Math.min(5, Math.max(1, Number(rating) || 5)),
    isPublished: false, // Must be approved by admin
    createdAt: new Date().toISOString().split('T')[0]
  };

  data.testimonials.unshift(newTestimonial);
  dbManager.saveDatabase();
  dbManager.logAudit('TESTIMONIAL_SUBMITTED', 'Public Visitor', 'Testimonial', `Testimoni dari ${parentName} menunggu moderasi.`, req.ip);

  res.json({ success: true, message: 'Terima kasih atas ulasan Ayah/Bunda. Testimoni akan ditampilkan setelah diverifikasi admin.' });
});

// Public Payment Confirmation Submission
apiRouter.post('/public/payment-confirm', (req: Request, res: Response) => {
  const { registrationNumber, parentName, amount, bankDestination, paymentProofUrl, notes } = req.body;
  if (!registrationNumber || !parentName) {
    res.status(400).json({ success: false, message: 'Nomor pendaftaran dan nama pengirim wajib diisi.' });
    return;
  }

  const data = dbManager.getData();
  const app = data.ppdb.find(p => p.registrationNumber.toUpperCase() === registrationNumber.trim().toUpperCase());
  if (app) {
    app.paymentStatus = 'Menunggu Konfirmasi';
    app.paymentProofUrl = paymentProofUrl || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80';
    app.updatedAt = new Date().toISOString();
    dbManager.saveDatabase();
  }

  dbManager.logAudit('PAYMENT_CONFIRMATION', parentName, 'Payment System', `Konfirmasi pembayaran untuk ${registrationNumber} sebesar Rp ${amount || '-'}`, req.ip);

  res.json({ success: true, message: 'Konfirmasi pembayaran berhasil dikirim. Petugas keuangan sekolah akan memverifikasi.' });
});

// -------------------------------------------------------------
// AUTHENTICATION ENDPOINTS
// -------------------------------------------------------------

apiRouter.post('/auth/login', (req: Request, res: Response) => {
  const { username, password } = req.body;
  const ip = req.ip || '127.0.0.1';

  // Check rate limiting
  const attempt = loginAttempts.get(ip);
  if (attempt && attempt.lockUntil > Date.now()) {
    const remainingSeconds = Math.ceil((attempt.lockUntil - Date.now()) / 1000);
    res.status(429).json({ success: false, message: `Terlalu banyak percobaan login gagal. Silakan coba lagi dalam ${remainingSeconds} detik.` });
    return;
  }

  if (!username || !password) {
    res.status(400).json({ success: false, message: 'Username dan password wajib diisi.' });
    return;
  }

  const data = dbManager.getData();
  const user = data.users.find(u => u.username.toLowerCase() === username.trim().toLowerCase());

  if (!user || !verifyPassword(password, user.passwordHash, user.salt)) {
    const current = attempt || { count: 0, lockUntil: 0 };
    current.count += 1;
    if (current.count >= 5) {
      current.lockUntil = Date.now() + 60 * 1000; // 1 min lockout
    }
    loginAttempts.set(ip, current);

    dbManager.logAudit('LOGIN_FAILED', username, 'Authentication', 'Percobaan login gagal dengan kredensial salah.', ip);
    res.status(401).json({ success: false, message: 'Username atau password yang Anda masukkan salah.' });
    return;
  }

  // Login successful
  loginAttempts.delete(ip);
  user.lastLogin = new Date().toISOString();
  dbManager.saveDatabase();

  const token = `tok_${crypto.randomBytes(32).toString('hex')}`;
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours

  activeSessions.set(token, {
    userId: user.id,
    username: user.username,
    role: user.role,
    expiresAt
  });

  dbManager.logAudit('LOGIN_SUCCESS', user.username, 'Authentication', `Login berhasil sebagai ${user.role}.`, ip);

  const safeUser: UserAccount = {
    id: user.id,
    username: user.username,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    phone: user.phone,
    isTwoFactorEnabled: user.isTwoFactorEnabled,
    lastLogin: user.lastLogin
  };

  res.json({
    success: true,
    message: 'Login berhasil. Selamat datang di CMS TK Qur\'an Para Sahabat.',
    token,
    user: safeUser
  });
});

apiRouter.get('/auth/me', requireAuth(), (req: Request, res: Response) => {
  const session = (req as any).user;
  const data = dbManager.getData();
  const user = data.users.find(u => u.id === session.userId);
  if (!user) {
    res.status(404).json({ success: false, message: 'Pengguna tidak ditemukan.' });
    return;
  }

  const safeUser: UserAccount = {
    id: user.id,
    username: user.username,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    phone: user.phone,
    isTwoFactorEnabled: user.isTwoFactorEnabled,
    lastLogin: user.lastLogin
  };

  res.json({ success: true, user: safeUser });
});

apiRouter.post('/auth/logout', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7);
    activeSessions.delete(token);
  }
  res.json({ success: true, message: 'Logout berhasil.' });
});

apiRouter.post('/auth/change-password', requireAuth(), (req: Request, res: Response) => {
  const session = (req as any).user;
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword || newPassword.length < 6) {
    res.status(400).json({ success: false, message: 'Password baru minimal 6 karakter.' });
    return;
  }

  const data = dbManager.getData();
  const user = data.users.find(u => u.id === session.userId);
  if (!user || !verifyPassword(oldPassword, user.passwordHash, user.salt)) {
    res.status(400).json({ success: false, message: 'Password lama salah.' });
    return;
  }

  const newSalt = generateSalt();
  const newHash = crypto.pbkdf2Sync(newPassword, newSalt, 1000, 64, 'sha512').toString('hex');
  user.salt = newSalt;
  user.passwordHash = newHash;
  dbManager.saveDatabase();

  dbManager.logAudit('PASSWORD_CHANGED', user.username, 'Security', 'Password akun berhasil diubah.', req.ip);

  res.json({ success: true, message: 'Password berhasil diperbarui.' });
});

// -------------------------------------------------------------
// CMS ADMIN OPERATIONS
// -------------------------------------------------------------

// Get full CMS Database state
apiRouter.get('/cms/data', requireAuth(), (req: Request, res: Response) => {
  const data = dbManager.getData();
  // Strip password hashes from users
  const safeUsers: UserAccount[] = data.users.map(u => ({
    id: u.id,
    username: u.username,
    fullName: u.fullName,
    email: u.email,
    role: u.role,
    phone: u.phone,
    isTwoFactorEnabled: u.isTwoFactorEnabled,
    lastLogin: u.lastLogin
  }));

  res.json({
    success: true,
    data: {
      ...data,
      users: safeUsers
    }
  });
});

// Update School Settings
apiRouter.put('/cms/settings', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  data.settings = { ...data.settings, ...req.body };
  dbManager.saveDatabase();
  dbManager.logAudit('SETTINGS_UPDATED', user.username, 'School Settings', 'Memperbarui konfigurasi utama sekolah.', req.ip);
  res.json({ success: true, message: 'Pengaturan sekolah berhasil disimpan.', data: data.settings });
});

// Program CRUD
apiRouter.post('/cms/programs', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  const newProg: ProgramItem = {
    id: `prog-${Date.now()}`,
    order: data.programs.length + 1,
    isActive: true,
    ...req.body
  };
  data.programs.push(newProg);
  dbManager.saveDatabase();
  dbManager.logAudit('PROGRAM_CREATED', user.username, 'Programs', `Menambahkan program: ${newProg.title}`, req.ip);
  res.json({ success: true, message: 'Program baru berhasil ditambahkan.', data: newProg });
});

apiRouter.put('/cms/programs/:id', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  const index = data.programs.findIndex(p => p.id === id);
  if (index === -1) {
    res.status(404).json({ success: false, message: 'Program tidak ditemukan.' });
    return;
  }
  data.programs[index] = { ...data.programs[index], ...req.body };
  dbManager.saveDatabase();
  dbManager.logAudit('PROGRAM_UPDATED', user.username, 'Programs', `Memperbarui program: ${data.programs[index].title}`, req.ip);
  res.json({ success: true, message: 'Program berhasil diperbarui.', data: data.programs[index] });
});

apiRouter.delete('/cms/programs/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  const item = data.programs.find(p => p.id === id);
  data.programs = data.programs.filter(p => p.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('PROGRAM_DELETED', user.username, 'Programs', `Menghapus program: ${item?.title || id}`, req.ip);
  res.json({ success: true, message: 'Program berhasil dihapus.' });
});

// Tahfizh Tracks CRUD
apiRouter.post('/cms/tahfizh', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  const newTahfizh: TahfizhProgram = {
    id: `tahfizh-${Date.now()}`,
    order: data.tahfizh.length + 1,
    isActive: true,
    ...req.body
  };
  data.tahfizh.push(newTahfizh);
  dbManager.saveDatabase();
  dbManager.logAudit('TAHFIZH_TRACK_CREATED', user.username, 'Tahfizh', `Menambahkan jalur tahfizh: ${newTahfizh.title}`, req.ip);
  res.json({ success: true, message: 'Jalur program tahfizh berhasil ditambahkan.', data: newTahfizh });
});

apiRouter.put('/cms/tahfizh/:id', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  const index = data.tahfizh.findIndex(t => t.id === id);
  if (index === -1) {
    res.status(404).json({ success: false, message: 'Data tahfizh tidak ditemukan.' });
    return;
  }
  data.tahfizh[index] = { ...data.tahfizh[index], ...req.body };
  dbManager.saveDatabase();
  dbManager.logAudit('TAHFIZH_TRACK_UPDATED', user.username, 'Tahfizh', `Memperbarui jalur tahfizh: ${data.tahfizh[index].title}`, req.ip);
  res.json({ success: true, message: 'Data tahfizh berhasil diperbarui.', data: data.tahfizh[index] });
});

apiRouter.delete('/cms/tahfizh/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  data.tahfizh = data.tahfizh.filter(t => t.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('TAHFIZH_TRACK_DELETED', user.username, 'Tahfizh', `Menghapus jalur tahfizh ID: ${id}`, req.ip);
  res.json({ success: true, message: 'Data tahfizh berhasil dihapus.' });
});

// Teachers CRUD
apiRouter.post('/cms/teachers', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  const newTeacher: TeacherItem = {
    id: `teach-${Date.now()}`,
    order: data.teachers.length + 1,
    isActive: true,
    ...req.body
  };
  data.teachers.push(newTeacher);
  dbManager.saveDatabase();
  dbManager.logAudit('TEACHER_CREATED', user.username, 'Teachers', `Menambahkan guru: ${newTeacher.name}`, req.ip);
  res.json({ success: true, message: 'Data guru berhasil ditambahkan.', data: newTeacher });
});

apiRouter.put('/cms/teachers/:id', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  const index = data.teachers.findIndex(t => t.id === id);
  if (index === -1) {
    res.status(404).json({ success: false, message: 'Data guru tidak ditemukan.' });
    return;
  }
  data.teachers[index] = { ...data.teachers[index], ...req.body };
  dbManager.saveDatabase();
  dbManager.logAudit('TEACHER_UPDATED', user.username, 'Teachers', `Memperbarui profil guru: ${data.teachers[index].name}`, req.ip);
  res.json({ success: true, message: 'Data guru berhasil diperbarui.', data: data.teachers[index] });
});

apiRouter.delete('/cms/teachers/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  data.teachers = data.teachers.filter(t => t.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('TEACHER_DELETED', user.username, 'Teachers', `Menghapus guru ID: ${id}`, req.ip);
  res.json({ success: true, message: 'Data guru berhasil dihapus.' });
});

// Gallery CRUD
apiRouter.post('/cms/gallery', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  const newGal: GalleryItem = {
    id: `gal-${Date.now()}`,
    order: data.gallery.length + 1,
    date: new Date().toISOString().split('T')[0],
    isFeatured: false,
    ...req.body
  };
  data.gallery.unshift(newGal);
  dbManager.saveDatabase();
  dbManager.logAudit('GALLERY_CREATED', user.username, 'Gallery', `Menambahkan foto galeri: ${newGal.title}`, req.ip);
  res.json({ success: true, message: 'Foto galeri berhasil ditambahkan.', data: newGal });
});

apiRouter.put('/cms/gallery/:id', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  const index = data.gallery.findIndex(g => g.id === id);
  if (index === -1) {
    res.status(404).json({ success: false, message: 'Foto tidak ditemukan.' });
    return;
  }
  data.gallery[index] = { ...data.gallery[index], ...req.body };
  dbManager.saveDatabase();
  dbManager.logAudit('GALLERY_UPDATED', user.username, 'Gallery', `Memperbarui foto: ${data.gallery[index].title}`, req.ip);
  res.json({ success: true, message: 'Data galeri berhasil diperbarui.', data: data.gallery[index] });
});

apiRouter.delete('/cms/gallery/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  data.gallery = data.gallery.filter(g => g.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('GALLERY_DELETED', user.username, 'Gallery', `Menghapus foto galeri ID: ${id}`, req.ip);
  res.json({ success: true, message: 'Foto galeri berhasil dihapus.' });
});

// Articles CRUD
apiRouter.post('/cms/articles', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  const { title, content, excerpt, category, featuredImage, focusKeyword, metaDescription } = req.body;
  
  const slug = title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const newArt: ArticleItem = {
    id: `art-${Date.now()}`,
    title: title || 'Judul Artikel Baru',
    slug: `${slug}-${Date.now().toString().slice(-4)}`,
    category: category || 'Berita Sekolah',
    featuredImage: featuredImage || 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
    excerpt: excerpt || '',
    content: content || '',
    author: user.username,
    publishedDate: new Date().toISOString().split('T')[0],
    readTimeMinutes: Math.max(2, Math.ceil((content || '').split(' ').length / 150)),
    seoTitle: `${title} | TK Qur'an Para Sahabat`,
    metaDescription: metaDescription || excerpt || '',
    focusKeyword: focusKeyword || '',
    isPublished: true,
    ...req.body
  };

  data.articles.unshift(newArt);
  dbManager.saveDatabase();
  dbManager.logAudit('ARTICLE_CREATED', user.username, 'Articles', `Membuat artikel: ${newArt.title}`, req.ip);
  res.json({ success: true, message: 'Artikel berhasil diterbitkan.', data: newArt });
});

apiRouter.put('/cms/articles/:id', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  const index = data.articles.findIndex(a => a.id === id);
  if (index === -1) {
    res.status(404).json({ success: false, message: 'Artikel tidak ditemukan.' });
    return;
  }
  data.articles[index] = { ...data.articles[index], ...req.body };
  dbManager.saveDatabase();
  dbManager.logAudit('ARTICLE_UPDATED', user.username, 'Articles', `Memperbarui artikel: ${data.articles[index].title}`, req.ip);
  res.json({ success: true, message: 'Artikel berhasil diperbarui.', data: data.articles[index] });
});

apiRouter.delete('/cms/articles/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  data.articles = data.articles.filter(a => a.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('ARTICLE_DELETED', user.username, 'Articles', `Menghapus artikel ID: ${id}`, req.ip);
  res.json({ success: true, message: 'Artikel berhasil dihapus.' });
});

// PPDB Application Management
apiRouter.put('/cms/ppdb/:id/status', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const { status, paymentStatus } = req.body;
  const data = dbManager.getData();
  const app = data.ppdb.find(p => p.id === id);
  if (!app) {
    res.status(404).json({ success: false, message: 'Data pendaftaran tidak ditemukan.' });
    return;
  }
  if (status) app.status = status;
  if (paymentStatus) app.paymentStatus = paymentStatus;
  app.updatedAt = new Date().toISOString();
  dbManager.saveDatabase();
  dbManager.logAudit('PPDB_STATUS_CHANGED', user.username, 'PPDB', `Status PPDB ${app.registrationNumber} diubah ke ${status}`, req.ip);
  res.json({ success: true, message: 'Status pendaftar berhasil diubah.', data: app });
});

apiRouter.delete('/cms/ppdb/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  data.ppdb = data.ppdb.filter(p => p.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('PPDB_DELETED', user.username, 'PPDB', `Menghapus berkas pendaftar ID: ${id}`, req.ip);
  res.json({ success: true, message: 'Data pendaftar berhasil dihapus.' });
});

// Testimonials moderation
apiRouter.put('/cms/testimonials/:id/publish', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const { isPublished } = req.body;
  const data = dbManager.getData();
  const item = data.testimonials.find(t => t.id === id);
  if (!item) {
    res.status(404).json({ success: false, message: 'Testimoni tidak ditemukan.' });
    return;
  }
  item.isPublished = Boolean(isPublished);
  dbManager.saveDatabase();
  dbManager.logAudit('TESTIMONIAL_PUBLISH_TOGGLED', user.username, 'Testimonials', `Status publish testimoni ${item.parentName}: ${item.isPublished}`, req.ip);
  res.json({ success: true, message: 'Status testimoni berhasil diperbarui.', data: item });
});

apiRouter.delete('/cms/testimonials/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  data.testimonials = data.testimonials.filter(t => t.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('TESTIMONIAL_DELETED', user.username, 'Testimonials', `Menghapus testimoni ID: ${id}`, req.ip);
  res.json({ success: true, message: 'Testimoni berhasil dihapus.' });
});

// Schedules CRUD
apiRouter.post('/cms/schedules', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  const newSch: ScheduleEvent = {
    id: `sch-${Date.now()}`,
    isUpcoming: true,
    ...req.body
  };
  data.schedules.push(newSch);
  dbManager.saveDatabase();
  dbManager.logAudit('SCHEDULE_CREATED', user.username, 'Schedule', `Menambah agenda kegiatan: ${newSch.title}`, req.ip);
  res.json({ success: true, message: 'Agenda kegiatan berhasil ditambahkan.', data: newSch });
});

apiRouter.put('/cms/schedules/:id', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  const index = data.schedules.findIndex(s => s.id === id);
  if (index === -1) {
    res.status(404).json({ success: false, message: 'Agenda tidak ditemukan.' });
    return;
  }
  data.schedules[index] = { ...data.schedules[index], ...req.body };
  dbManager.saveDatabase();
  dbManager.logAudit('SCHEDULE_UPDATED', user.username, 'Schedule', `Memperbarui agenda: ${data.schedules[index].title}`, req.ip);
  res.json({ success: true, message: 'Agenda berhasil diperbarui.', data: data.schedules[index] });
});

apiRouter.delete('/cms/schedules/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  data.schedules = data.schedules.filter(s => s.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('SCHEDULE_DELETED', user.username, 'Schedule', `Menghapus agenda ID: ${id}`, req.ip);
  res.json({ success: true, message: 'Agenda berhasil dihapus.' });
});

// Student Progress CRUD (Parent Portal Tracker)
apiRouter.post('/cms/students', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  const newStud: StudentProgress = {
    id: `stud-${Date.now()}`,
    studentId: `STU-${Date.now().toString().slice(-4)}`,
    updatedDate: new Date().toISOString().split('T')[0],
    ...req.body
  };
  data.students.push(newStud);
  dbManager.saveDatabase();
  dbManager.logAudit('STUDENT_RECORD_CREATED', user.username, 'Students', `Menambahkan santri: ${newStud.fullName}`, req.ip);
  res.json({ success: true, message: 'Data progres santri berhasil ditambahkan.', data: newStud });
});

apiRouter.put('/cms/students/:id', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  const index = data.students.findIndex(s => s.id === id);
  if (index === -1) {
    res.status(404).json({ success: false, message: 'Data santri tidak ditemukan.' });
    return;
  }
  data.students[index] = { ...data.students[index], ...req.body, updatedDate: new Date().toISOString().split('T')[0] };
  dbManager.saveDatabase();
  dbManager.logAudit('STUDENT_RECORD_UPDATED', user.username, 'Students', `Memperbarui capaian santri: ${data.students[index].fullName}`, req.ip);
  res.json({ success: true, message: 'Data capaian santri berhasil diperbarui.', data: data.students[index] });
});

apiRouter.delete('/cms/students/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  data.students = data.students.filter(s => s.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('STUDENT_RECORD_DELETED', user.username, 'Students', `Menghapus santri ID: ${id}`, req.ip);
  res.json({ success: true, message: 'Data santri berhasil dihapus.' });
});

// FAQ CRUD
apiRouter.post('/cms/faqs', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  const newFaq: FaqItem = {
    id: `faq-${Date.now()}`,
    order: data.faqs.length + 1,
    isActive: true,
    ...req.body
  };
  data.faqs.push(newFaq);
  dbManager.saveDatabase();
  dbManager.logAudit('FAQ_CREATED', user.username, 'FAQ', `Menambahkan pertanyaan FAQ: ${newFaq.question.substring(0, 30)}...`, req.ip);
  res.json({ success: true, message: 'FAQ berhasil ditambahkan.', data: newFaq });
});

apiRouter.put('/cms/faqs/:id', requireAuth(), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  const index = data.faqs.findIndex(f => f.id === id);
  if (index === -1) {
    res.status(404).json({ success: false, message: 'FAQ tidak ditemukan.' });
    return;
  }
  data.faqs[index] = { ...data.faqs[index], ...req.body };
  dbManager.saveDatabase();
  dbManager.logAudit('FAQ_UPDATED', user.username, 'FAQ', `Memperbarui FAQ ID: ${id}`, req.ip);
  res.json({ success: true, message: 'FAQ berhasil diperbarui.', data: data.faqs[index] });
});

apiRouter.delete('/cms/faqs/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  data.faqs = data.faqs.filter(f => f.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('FAQ_DELETED', user.username, 'FAQ', `Menghapus FAQ ID: ${id}`, req.ip);
  res.json({ success: true, message: 'FAQ berhasil dihapus.' });
});

// SEO & Webmaster Settings
apiRouter.put('/cms/seo', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  data.seo = { ...data.seo, ...req.body };
  dbManager.saveDatabase();
  dbManager.logAudit('SEO_UPDATED', user.username, 'SEO Settings', 'Memperbarui konfigurasi SEO dan Google Verification.', req.ip);
  res.json({ success: true, message: 'Pengaturan SEO berhasil diperbarui.', data: data.seo });
});

// Bank Accounts CRUD
apiRouter.post('/cms/banks', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  const newBank: BankAccount = {
    id: `bank-${Date.now()}`,
    ...req.body
  };
  data.bankAccounts.push(newBank);
  dbManager.saveDatabase();
  dbManager.logAudit('BANK_CREATED', user.username, 'Payment', `Menambahkan rekening: ${newBank.bankName}`, req.ip);
  res.json({ success: true, message: 'Rekening bank berhasil ditambahkan.', data: newBank });
});

apiRouter.put('/cms/banks/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  const index = data.bankAccounts.findIndex(b => b.id === id);
  if (index === -1) {
    res.status(404).json({ success: false, message: 'Rekening tidak ditemukan.' });
    return;
  }
  data.bankAccounts[index] = { ...data.bankAccounts[index], ...req.body };
  dbManager.saveDatabase();
  dbManager.logAudit('BANK_UPDATED', user.username, 'Payment', `Memperbarui rekening: ${data.bankAccounts[index].bankName}`, req.ip);
  res.json({ success: true, message: 'Rekening bank berhasil diperbarui.', data: data.bankAccounts[index] });
});

apiRouter.delete('/cms/banks/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  data.bankAccounts = data.bankAccounts.filter(b => b.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('BANK_DELETED', user.username, 'Payment', `Menghapus rekening ID: ${id}`, req.ip);
  res.json({ success: true, message: 'Rekening bank berhasil dihapus.' });
});

// User Management (Admin only)
apiRouter.post('/cms/users', requireAuth(['admin']), (req: Request, res: Response) => {
  const currentUser = (req as any).user;
  const { username, fullName, email, password, role, phone } = req.body;

  if (!username || !password || !fullName) {
    res.status(400).json({ success: false, message: 'Username, nama lengkap, dan password wajib diisi.' });
    return;
  }

  const data = dbManager.getData();
  if (data.users.some(u => u.username.toLowerCase() === username.trim().toLowerCase())) {
    res.status(400).json({ success: false, message: 'Username sudah digunakan.' });
    return;
  }

  const salt = generateSalt();
  const passwordHash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');

  const newUser = {
    id: `usr-${Date.now()}`,
    username: username.trim().toLowerCase(),
    fullName: fullName.trim(),
    email: email?.trim() || `${username}@parasahabat.sch.id`,
    role: (role === 'editor' ? 'editor' : 'admin') as 'admin' | 'editor',
    phone: phone?.trim() || '',
    isTwoFactorEnabled: false,
    lastLogin: undefined,
    passwordHash,
    salt
  };

  data.users.push(newUser);
  dbManager.saveDatabase();
  dbManager.logAudit('USER_CREATED', currentUser.username, 'User Management', `Membuat akun pengguna baru: ${newUser.username} (${newUser.role})`, req.ip);

  res.json({
    success: true,
    message: 'Pengguna baru berhasil dibuat.',
    data: {
      id: newUser.id,
      username: newUser.username,
      fullName: newUser.fullName,
      email: newUser.email,
      role: newUser.role,
      phone: newUser.phone,
      isTwoFactorEnabled: false
    }
  });
});

apiRouter.delete('/cms/users/:id', requireAuth(['admin']), (req: Request, res: Response) => {
  const currentUser = (req as any).user;
  const { id } = req.params;
  const data = dbManager.getData();
  
  if (data.users.length <= 1) {
    res.status(400).json({ success: false, message: 'Tidak dapat menghapus satu-satunya akun administrator.' });
    return;
  }

  const target = data.users.find(u => u.id === id);
  if (target?.username === currentUser.username) {
    res.status(400).json({ success: false, message: 'Anda tidak dapat menghapus akun Anda sendiri saat sedang login.' });
    return;
  }

  data.users = data.users.filter(u => u.id !== id);
  dbManager.saveDatabase();
  dbManager.logAudit('USER_DELETED', currentUser.username, 'User Management', `Menghapus user ID: ${id}`, req.ip);
  res.json({ success: true, message: 'Pengguna berhasil dihapus.' });
});

// Media upload endpoint (supports data URL and direct upload)
apiRouter.post('/cms/media/upload', requireAuth(), (req: Request, res: Response) => {
  const { dataUrl, filename } = req.body;
  if (!dataUrl) {
    res.status(400).json({ success: false, message: 'Data gambar diperlukan.' });
    return;
  }
  // In our cloud container environment, we can return the uploaded image or dataUrl directly
  res.json({
    success: true,
    message: 'Media berhasil diunggah.',
    url: dataUrl,
    filename: filename || `upload-${Date.now()}.png`
  });
});

// Full database backup export (Admin only)
apiRouter.get('/cms/database/backup', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const data = dbManager.getData();
  dbManager.logAudit('DATABASE_BACKUP_DOWNLOADED', user.username, 'Database Backup', 'Mengunduh cadangan lengkap basis data sekolah.', req.ip);
  
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', `attachment; filename=backup-tkquranparasahabat-${new Date().toISOString().split('T')[0]}.json`);
  res.json({
    appName: "TK Qur'an Para Sahabat Kampung Baru",
    backupTimestamp: new Date().toISOString(),
    version: "2.0.0",
    data
  });
});

// Full database restore import (Admin only)
apiRouter.post('/cms/database/restore', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const { restoredData } = req.body;

  if (!restoredData || typeof restoredData !== 'object' || !restoredData.settings) {
    res.status(400).json({ success: false, message: 'Format data backup tidak valid.' });
    return;
  }

  // Preserve current users if not supplied or ensure current admin is preserved
  const currentData = dbManager.getData();
  const safeUsers = restoredData.users && restoredData.users.length > 0 ? restoredData.users : currentData.users;

  const validDatabase = {
    ...currentData,
    ...restoredData,
    users: safeUsers
  };

  dbManager.saveDatabase(validDatabase);
  dbManager.logAudit('DATABASE_RESTORED', user.username, 'Database Backup', 'Memulihkan database dari file cadangan.', req.ip);

  res.json({ success: true, message: 'Data website berhasil dipulihkan dari cadangan!', data: validDatabase });
});

// Reset database to initial school defaults (Admin only)
apiRouter.post('/cms/database/reset', requireAuth(['admin']), (req: Request, res: Response) => {
  const user = (req as any).user;
  const fresh = JSON.parse(JSON.stringify(initialData));
  dbManager.saveDatabase(fresh);
  dbManager.logAudit('DATABASE_RESET_DEFAULT', user.username, 'Database Backup', 'Mereset konfigurasi database ke setelan default awal.', req.ip);

  res.json({ success: true, message: 'Database telah direset ke setelan awal default.', data: fresh });
});
