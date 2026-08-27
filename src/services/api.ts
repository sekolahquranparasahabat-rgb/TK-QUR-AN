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
} from '../types/index.ts';

const TOKEN_KEY = 'tk_parasahabat_token';

export const getStoredToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

export const setStoredToken = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const removeStoredToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export interface PublicAllResponse {
  settings: SchoolSettings;
  programs: ProgramItem[];
  tahfizh: TahfizhProgram[];
  teachers: TeacherItem[];
  gallery: GalleryItem[];
  articles: ArticleItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  schedules: ScheduleEvent[];
  bankAccounts: BankAccount[];
  seo: SeoSettings;
  stats: {
    totalStudents: number;
    totalTeachers: number;
    totalPrograms: number;
    ppdbRegistered: number;
    tahfizhSurahTarget: number;
  };
}

// Fetch all public data in one fast call
export async function fetchPublicData(): Promise<PublicAllResponse> {
  const res = await fetch('/api/public/all');
  if (!res.ok) {
    throw new Error('Gagal memuat data sekolah');
  }
  const json = await res.json();
  return json.data;
}

// Search student progress by NIS or name
export async function searchStudentProgress(query: string): Promise<StudentProgress[]> {
  const res = await fetch(`/api/public/student-progress?q=${encodeURIComponent(query)}`);
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'Gagal mencari data santri');
  }
  return json.data;
}

// Submit PPDB online application
export async function submitPpdbApplication(data: Partial<PpdbApplication>): Promise<{ message: string; data: PpdbApplication }> {
  const res = await fetch('/api/public/ppdb', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'Gagal mengirim pendaftaran');
  }
  return json;
}

// Submit Testimonial
export async function submitTestimonial(data: { parentName: string; childName?: string; roleDescription?: string; content: string; rating: number }) {
  const res = await fetch('/api/public/testimonial', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'Gagal mengirim testimoni');
  }
  return json;
}

// Submit Payment Confirmation
export async function submitPaymentConfirmation(data: { registrationNumber: string; parentName: string; amount: string; bankDestination: string; notes?: string }) {
  const res = await fetch('/api/public/payment-confirm', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'Gagal mengirim konfirmasi');
  }
  return json;
}

// -----------------------------------------------------------------
// AUTHENTICATED CMS API CALLS
// -----------------------------------------------------------------

function getAuthHeaders() {
  const token = getStoredToken();
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  };
}

export async function loginCms(username: string, password: string): Promise<{ token: string; user: UserAccount }> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'Login gagal');
  }
  setStoredToken(json.token);
  return { token: json.token, user: json.user };
}

export async function checkCurrentUser(): Promise<UserAccount | null> {
  const token = getStoredToken();
  if (!token) return null;
  try {
    const res = await fetch('/api/auth/me', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) {
      removeStoredToken();
      return null;
    }
    const json = await res.json();
    return json.user;
  } catch {
    return null;
  }
}

export async function logoutCms() {
  const token = getStoredToken();
  if (token) {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
    } catch (e) {
      console.error(e);
    }
    removeStoredToken();
  }
}

export async function fetchFullCmsData() {
  const res = await fetch('/api/cms/data', {
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.message || 'Gagal memuat data CMS');
  }
  return json.data;
}

export async function updateSchoolSettings(settings: Partial<SchoolSettings>) {
  const res = await fetch('/api/cms/settings', {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(settings)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

// Program operations
export async function createProgram(program: Partial<ProgramItem>) {
  const res = await fetch('/api/cms/programs', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(program)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function updateProgram(id: string, program: Partial<ProgramItem>) {
  const res = await fetch(`/api/cms/programs/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(program)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deleteProgram(id: string) {
  const res = await fetch(`/api/cms/programs/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// Tahfizh operations
export async function createTahfizh(item: Partial<TahfizhProgram>) {
  const res = await fetch('/api/cms/tahfizh', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function updateTahfizh(id: string, item: Partial<TahfizhProgram>) {
  const res = await fetch(`/api/cms/tahfizh/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deleteTahfizh(id: string) {
  const res = await fetch(`/api/cms/tahfizh/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// Teacher operations
export async function createTeacher(item: Partial<TeacherItem>) {
  const res = await fetch('/api/cms/teachers', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function updateTeacher(id: string, item: Partial<TeacherItem>) {
  const res = await fetch(`/api/cms/teachers/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deleteTeacher(id: string) {
  const res = await fetch(`/api/cms/teachers/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// Gallery operations
export async function createGalleryItem(item: Partial<GalleryItem>) {
  const res = await fetch('/api/cms/gallery', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deleteGalleryItem(id: string) {
  const res = await fetch(`/api/cms/gallery/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// Article operations
export async function createArticle(item: Partial<ArticleItem>) {
  const res = await fetch('/api/cms/articles', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function updateArticle(id: string, item: Partial<ArticleItem>) {
  const res = await fetch(`/api/cms/articles/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deleteArticle(id: string) {
  const res = await fetch(`/api/cms/articles/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// PPDB operations
export async function updatePpdbStatus(id: string, status: string, paymentStatus?: string) {
  const res = await fetch(`/api/cms/ppdb/${id}/status`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ status, paymentStatus })
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deletePpdb(id: string) {
  const res = await fetch(`/api/cms/ppdb/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// Testimonials
export async function toggleTestimonialPublish(id: string, isPublished: boolean) {
  const res = await fetch(`/api/cms/testimonials/${id}/publish`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify({ isPublished })
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deleteTestimonial(id: string) {
  const res = await fetch(`/api/cms/testimonials/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// Schedule Events
export async function createSchedule(item: Partial<ScheduleEvent>) {
  const res = await fetch('/api/cms/schedules', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deleteSchedule(id: string) {
  const res = await fetch(`/api/cms/schedules/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// Student progress
export async function createOrUpdateStudent(item: Partial<StudentProgress>) {
  const isEdit = Boolean(item.id);
  const url = isEdit ? `/api/cms/students/${item.id}` : '/api/cms/students';
  const method = isEdit ? 'PUT' : 'POST';
  const res = await fetch(url, {
    method,
    headers: getAuthHeaders(),
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deleteStudent(id: string) {
  const res = await fetch(`/api/cms/students/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// FAQs
export async function createOrUpdateFaq(item: Partial<FaqItem>) {
  const isEdit = Boolean(item.id);
  const url = isEdit ? `/api/cms/faqs/${item.id}` : '/api/cms/faqs';
  const method = isEdit ? 'PUT' : 'POST';
  const res = await fetch(url, {
    method,
    headers: getAuthHeaders(),
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deleteFaq(id: string) {
  const res = await fetch(`/api/cms/faqs/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// SEO
export async function updateSeoSettings(seo: Partial<SeoSettings>) {
  const res = await fetch('/api/cms/seo', {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(seo)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

// Bank accounts
export async function createOrUpdateBank(item: Partial<BankAccount>) {
  const isEdit = Boolean(item.id);
  const url = isEdit ? `/api/cms/banks/${item.id}` : '/api/cms/banks';
  const method = isEdit ? 'PUT' : 'POST';
  const res = await fetch(url, {
    method,
    headers: getAuthHeaders(),
    body: JSON.stringify(item)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deleteBank(id: string) {
  const res = await fetch(`/api/cms/banks/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// User accounts
export async function createUserAccount(user: { username: string; fullName: string; email?: string; password: string; role: string; phone?: string }) {
  const res = await fetch('/api/cms/users', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(user)
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

export async function deleteUserAccount(id: string) {
  const res = await fetch(`/api/cms/users/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// Media uploader (supports both File object and base64/URL string)
export async function uploadMediaFile(fileOrDataUrl: File | string, filename?: string): Promise<{ url: string; filename: string }> {
  let dataUrl = '';
  let finalFilename = filename;

  if (typeof fileOrDataUrl === 'string') {
    dataUrl = fileOrDataUrl;
  } else {
    finalFilename = fileOrDataUrl.name;
    dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(fileOrDataUrl);
    });
  }

  const res = await fetch('/api/cms/media/upload', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ dataUrl, filename: finalFilename })
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// Change user password
export async function changeUserPassword(oldPassword: string, newPassword: string) {
  const res = await fetch('/api/auth/change-password', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ oldPassword, newPassword })
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

// Database backup download
export async function getDatabaseBackup() {
  const res = await fetch('/api/cms/database/backup', {
    headers: getAuthHeaders()
  });
  if (!res.ok) throw new Error('Gagal mengunduh backup database.');
  return await res.json();
}

// Database restore from JSON file
export async function restoreDatabaseFromJson(restoredData: any) {
  const res = await fetch('/api/cms/database/restore', {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ restoredData })
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}

// Database reset to default
export async function resetDatabaseToDefault() {
  const res = await fetch('/api/cms/database/reset', {
    method: 'POST',
    headers: getAuthHeaders()
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json.data;
}
