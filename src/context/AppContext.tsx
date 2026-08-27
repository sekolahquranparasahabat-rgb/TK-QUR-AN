import React, { createContext, useContext, useState, useEffect } from 'react';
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
import {
  fetchPublicData,
  checkCurrentUser,
  loginCms,
  logoutCms,
  fetchFullCmsData,
  PublicAllResponse
} from '../services/api.ts';

interface ToastInfo {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AppContextType {
  // Public state
  isLoading: boolean;
  publicData: PublicAllResponse | null;
  refreshPublicData: () => Promise<void>;
  
  // Auth & CMS
  currentUser: UserAccount | null;
  isLoggedIn: boolean;
  isCmsOpen: boolean;
  setIsCmsOpen: (open: boolean) => void;
  cmsData: {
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
    users: UserAccount[];
    seo: SeoSettings;
    auditLogs: AuditLog[];
  } | null;
  refreshCmsData: () => Promise<void>;
  login: (u: string, p: string) => Promise<void>;
  logout: () => Promise<void>;

  // Interactive Modals
  activeArticle: ArticleItem | null;
  setActiveArticle: (article: ArticleItem | null) => void;
  isPpdbModalOpen: boolean;
  setIsPpdbModalOpen: (open: boolean) => void;
  isPaymentModalOpen: boolean;
  setIsPaymentModalOpen: (open: boolean) => void;
  isStudentPortalOpen: boolean;
  setIsStudentPortalOpen: (open: boolean) => void;
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (open: boolean) => void;
  isScheduleModalOpen: boolean;
  setIsScheduleModalOpen: (open: boolean) => void;
  isPwaModalOpen: boolean;
  setIsPwaModalOpen: (open: boolean) => void;

  // Toast notifications
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [publicData, setPublicData] = useState<PublicAllResponse | null>(null);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [isCmsOpen, setIsCmsOpen] = useState(false);
  const [cmsData, setCmsData] = useState<any>(null);

  // Modals
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const [isPpdbModalOpen, setIsPpdbModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isStudentPortalOpen, setIsStudentPortalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isPwaModalOpen, setIsPwaModalOpen] = useState(false);

  // Toast
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const refreshPublicData = async () => {
    try {
      const data = await fetchPublicData();
      setPublicData(data);
    } catch (e) {
      console.error('Failed to load public school data', e);
    }
  };

  const refreshCmsData = async () => {
    try {
      const data = await fetchFullCmsData();
      setCmsData(data);
    } catch (e) {
      console.error('Failed to load CMS data', e);
    }
  };

  useEffect(() => {
    const init = async () => {
      setIsLoading(true);
      await refreshPublicData();
      const user = await checkCurrentUser();
      if (user) {
        setCurrentUser(user);
        try {
          await refreshCmsData();
        } catch (e) {
          console.error(e);
        }
      }
      setIsLoading(false);
    };
    init();
  }, []);

  const login = async (u: string, p: string) => {
    const res = await loginCms(u, p);
    setCurrentUser(res.user);
    setIsLoginModalOpen(false);
    setIsCmsOpen(true);
    await refreshCmsData();
    showToast(`Selamat datang kembali, ${res.user.fullName}!`, 'success');
  };

  const logout = async () => {
    await logoutCms();
    setCurrentUser(null);
    setIsCmsOpen(false);
    setCmsData(null);
    showToast('Anda telah berhasil keluar dari CMS.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        isLoading,
        publicData,
        refreshPublicData,
        currentUser,
        isLoggedIn: Boolean(currentUser),
        isCmsOpen,
        setIsCmsOpen,
        cmsData,
        refreshCmsData,
        login,
        logout,
        activeArticle,
        setActiveArticle,
        isPpdbModalOpen,
        setIsPpdbModalOpen,
        isPaymentModalOpen,
        setIsPaymentModalOpen,
        isStudentPortalOpen,
        setIsStudentPortalOpen,
        isLoginModalOpen,
        setIsLoginModalOpen,
        isScheduleModalOpen,
        setIsScheduleModalOpen,
        isPwaModalOpen,
        setIsPwaModalOpen,
        toasts,
        showToast,
        dismissToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
