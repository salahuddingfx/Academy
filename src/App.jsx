import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Modal from './components/Modal';
import SupportChatModal from './components/SupportChatModal';
import { SmoothCursor } from './components/ui/smooth-cursor';
import {
  DeveloperProfileModalContent,
  EditProfileModalContent,
  MyProgressModalContent,
  MySubmissionsModalContent,
  TaskDetailsContent,
  TaskSubmitForm,
  TeamMemberModalContent,
} from './components/TaskModals';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TeamPage from './pages/TeamPage';
import TeamMemberPage from './pages/TeamMemberPage';
import TechnologiesPage from './pages/TechnologiesPage';
import ReviewsPage from './pages/ReviewsPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import LeaderboardPage from './pages/LeaderboardPage';
import LessonsPage from './pages/LessonsPage';
import QuizzesPage from './pages/QuizzesPage';
import SubmissionsPage from './pages/SubmissionsPage';
import ProgressPage from './pages/ProgressPage';
import ProfilePage from './pages/ProfilePage';
import TasksPage from './pages/TasksPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import StaffSubmissionsPage from './pages/StaffSubmissionsPage';
import StaffModerationPage from './pages/StaffModerationPage';
import { NotFoundPage } from './components/ui/404-page-not-found';

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  const location = useLocation();
  if (!currentUser) {
    return <Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />;
  }
  return children;
}

function RoleRoute({ roles, children }) {
  const { currentUser } = useAuth();
  const location = useLocation();
  if (!currentUser) {
    return <Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />;
  }
  const role = currentUser.role || 'student';
  if (!roles.includes(role)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function AppShell() {
  const { currentUser, userSubmissions } = useAuth();
  const location = useLocation();
  const [modalState, setModalState] = useState(null);
  const [supportOpen, setSupportOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    function onScroll() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      setShowScrollTop(scrollTop > 180);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const closeModal = () => setModalState(null);

  function openTaskDetails(task, classNumber) {
    setModalState({
      title: `${task.title} — Class ${classNumber}`,
      content: (
        <TaskDetailsContent
          task={task}
          classNumber={classNumber}
          onOpenSubmit={(t, c) => openTaskSubmit(t, c)}
        />
      ),
    });
  }

  function openTaskSubmit(task, classNumber) {
    if (!currentUser) {
      alert('Please login to submit tasks!');
      return;
    }
    setModalState({
      title: `Submit Assignment — Class ${classNumber}`,
      content: <TaskSubmitForm task={task} classNumber={classNumber} onClose={closeModal} />,
    });
  }

  function openTeamMember(member) {
    setModalState({
      title: `${member.name} — ${member.role}`,
      content: <TeamMemberModalContent member={member} onClose={closeModal} />,
    });
  }

  function openDeveloperProfile() {
    setModalState({
      title: 'Developer Profile — Salah Uddin Kader',
      content: <DeveloperProfileModalContent onClose={closeModal} />,
    });
  }

  function openMySubmissions() {
    setModalState({
      title: 'My Submissions',
      content: <MySubmissionsModalContent submissions={userSubmissions} onClose={closeModal} />,
    });
  }

  function openMyProgress() {
    setModalState({
      title: 'Learning Progress',
      content: (
        <MyProgressModalContent completedTasks={userSubmissions.length} onClose={closeModal} />
      ),
    });
  }

  function openEditProfile() {
    setModalState({
      title: 'Edit Profile',
      content: <EditProfileModalContent onClose={closeModal} />,
    });
  }

  const isDashboardRoute =
    location.pathname.startsWith('/dashboard') ||
    location.pathname.startsWith('/admin') ||
    location.pathname.startsWith('/staff') ||
    location.pathname === '/tasks';

  return (
    <div className="relative min-h-screen flex flex-col bg-stone-100 text-stone-900 overflow-x-clip">
      <SmoothCursor />
      {/* Ambient Liquid Morphing Shapes (single-color solid translucent) */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="animate-liquid-morph absolute -top-24 -left-24 h-96 w-96 bg-emerald-500/[0.06] blur-3xl" />
        <div className="animate-liquid-morph-slow absolute top-1/3 -right-28 h-[28rem] w-[28rem] bg-emerald-600/[0.05] blur-3xl" />
        <div className="animate-liquid-morph absolute bottom-1/4 left-1/4 h-80 w-80 bg-stone-300/35 blur-3xl" />
      </div>

      {!isDashboardRoute && <Navbar />}

      <main
        className={
          isDashboardRoute
            ? 'relative z-10 flex-1 w-full px-2 py-2 sm:px-4 sm:py-3'
            : 'relative z-10 flex-1 w-full px-3 pt-2 pb-6 sm:px-6 sm:pt-3 sm:pb-8 lg:px-10 xl:px-14 2xl:px-20'
        }
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/team/:id" element={<TeamMemberPage />} />
              <Route path="/technologies" element={<TechnologiesPage />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage onViewTask={openTaskDetails} onSubmitTask={openTaskSubmit} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/submissions"
                element={
                  <ProtectedRoute>
                    <SubmissionsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/progress"
                element={
                  <ProtectedRoute>
                    <ProgressPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/technologies"
                element={
                  <ProtectedRoute>
                    <TechnologiesPage inDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/leaderboard"
                element={
                  <ProtectedRoute>
                    <LeaderboardPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/lessons"
                element={
                  <ProtectedRoute>
                    <LessonsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/quizzes"
                element={
                  <ProtectedRoute>
                    <QuizzesPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/reviews"
                element={
                  <ProtectedRoute>
                    <ReviewsPage inDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/tasks"
                element={
                  <ProtectedRoute>
                    <TasksPage onViewTask={openTaskDetails} onSubmitTask={openTaskSubmit} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin"
                element={
                  <RoleRoute roles={['admin']}>
                    <AdminDashboardPage />
                  </RoleRoute>
                }
              />
              <Route
                path="/staff/submissions"
                element={
                  <RoleRoute roles={['admin', 'instructor']}>
                    <StaffSubmissionsPage />
                  </RoleRoute>
                }
              />
              <Route
                path="/staff/moderation"
                element={
                  <RoleRoute roles={['admin', 'moderator']}>
                    <StaffModerationPage />
                  </RoleRoute>
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Modal isOpen={Boolean(modalState)} title={modalState?.title || ''} onClose={closeModal}>
        {modalState?.content}
      </Modal>

      <SupportChatModal isOpen={supportOpen} onClose={() => setSupportOpen(false)} />

      {/* Right-Edge Docked Support Tab */}
      <motion.button
        type="button"
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setSupportOpen(true)}
        aria-label="Open support chat"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-2.5 rounded-l-2xl bg-emerald-600/95 backdrop-blur-xl border border-r-0 border-emerald-400/40 px-2.5 py-4 text-white shadow-[-6px_0_24px_rgba(5,150,105,0.28)] hover:bg-emerald-700 transition-colors cursor-pointer"
      >
        <span className="relative">
          <MessageCircle className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-200 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300 border border-emerald-700" />
          </span>
        </span>
        <span className="text-[11px] font-bold uppercase tracking-[0.22em] [writing-mode:vertical-rl] rotate-180 select-none">
          Support
        </span>
      </motion.button>

      {/* Fluid Floating Scroll-to-Top Button with Scroll Progress Track */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 18, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            whileHover={{ y: -3, scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label={`Scroll to top (${Math.round(scrollProgress * 100)}%)`}
            title={`Scroll to top (${Math.round(scrollProgress * 100)}%)`}
            className="group fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 backdrop-blur-xl ring-1 ring-stone-900/10 text-emerald-700 shadow-[0_10px_30px_rgba(28,25,23,0.12)] hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
          >
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.16"
                strokeWidth="3"
              />
              <circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 21}
                strokeDashoffset={2 * Math.PI * 21 * (1 - scrollProgress)}
                className="transition-[stroke-dashoffset] duration-75 ease-out"
              />
            </svg>
            <ArrowUp className="relative z-10 h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {!isDashboardRoute && <Footer onOpenDeveloperProfile={openDeveloperProfile} />}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </ThemeProvider>
  );
}
