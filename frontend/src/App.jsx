import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginModal from "./components/LoginModal";
import ScrollToTop from "./components/ScrollToTop";
import StudyNex from "./components/help/StudyNex";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Blog from "./pages/Blog";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import InterviewPrep from "./pages/InterviewPrep";
import AIInterviewPrep from "./pages/AIInterviewPrep";
import Login from "./pages/Login";
import Register from "./pages/Register";

import FirstAid from "./components/courses/FirstAid";
import DoorSupervisor from "./components/courses/DoorSupervisor";
import SecurityGuard from "./components/courses/SecurityGuard";

import CourseDetails from "./components/courses/CourseDetails";
import TopicPage from "./components/interviewPrep/TopicPage";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import AdminCourses from "./components/admin/AdminCourses";
import CourseDetail from "./pages/CourseDetail";
import MyCourses from "./pages/MyCourses";
import AdminTests from "./pages/admin/AdminTests";
import StudentTests from "./pages/StudentTests";
import TakeTest from "./pages/TakeTest";
import TestReview from "./pages/TestReview";
import AdminLessons from "./components/admin/AdminLessons";
import CourseLearn from "./pages/CourseLearn";
import AdminQuizDraft from "./pages/admin/AiQuizDraft";
import ContactMessages from "./pages/admin/ContactMessages";
import ContactBanner from "./components/help/ContactBanner";

// Auth page layout
const AuthPage = ({ children }) => (
  <div className="flex justify-center px-4 py-16">
    <div className="w-full max-w-md">{children}</div>
  </div>
);

// Main application layout (must be inside Router)
function AppLayout() {
  const [showAuth, setShowAuth] = useState(false);
  const location = useLocation();

  const isAdminArea = location.pathname.startsWith("/admin");
  const isDashboardArea = location.pathname.startsWith("/dashboard");

  const hideGlobalComponents = isAdminArea || isDashboardArea;

  return (
    <>
      <Navbar onLoginClick={() => setShowAuth(true)} />

      <ScrollToTop />

      <div className="pt-16">
        <Routes>
          {/* Public pages */}
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<CourseDetail />} />
          <Route path="/courses/first-aid" element={<FirstAid />} />
          <Route path="/courses/door-supervisor" element={<DoorSupervisor />} />
          <Route path="/courses/security-guard" element={<SecurityGuard />} />
          <Route path="/courses/courseDetails" element={<CourseDetails />} />

          <Route path="/interview-preparation" element={<InterviewPrep />} />
          <Route
            path="/interview-preparation/:topicId"
            element={<TopicPage />}
          />
          <Route path="/ai-interview-prep" element={<AIInterviewPrep />} />

          <Route path="/resources" element={<Resources />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />

          {/* Auth pages */}
          <Route
            path="/login"
            element={
              <AuthPage>
                <Login />
              </AuthPage>
            }
          />
          <Route
            path="/register"
            element={
              <AuthPage>
                <Register />
              </AuthPage>
            }
          />

          {/* Student Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/courses"
            element={
              <ProtectedRoute role="student">
                <MyCourses />
              </ProtectedRoute>
            }
          />

          {/* Admin Dashboard */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/courses"
            element={
              <ProtectedRoute role="admin">
                <AdminCourses />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/tests"
            element={
              <ProtectedRoute role="admin">
                <AdminTests />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/tests"
            element={
              <ProtectedRoute role="student">
                <StudentTests />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/tests/:id/take"
            element={
              <ProtectedRoute role="student">
                <TakeTest />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/tests/review/:attemptId"
            element={
              <ProtectedRoute role="student">
                <TestReview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/courses/:id/lessons"
            element={
              <ProtectedRoute role="admin">
                <AdminLessons />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/courses/:id"
            element={
              <ProtectedRoute role="student">
                <CourseLearn />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/courses/:id/quiz-draft"
            element={
              <ProtectedRoute role="admin">
                <AdminQuizDraft />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/contact-messages"
            element={
              <ProtectedRoute role="admin">
                <ContactMessages />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>

      {/* Show only on public pages */}
      {!hideGlobalComponents && (
        <>
          <ContactBanner />
          {/* <StudyNex /> */}
          <Footer />
          <LoginModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
        </>
      )}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <div className="bg-black text-white min-h-screen font-['satoshi']">
        <Router>
          <AppLayout />
        </Router>

        <ToastContainer position="top-right" theme="dark" autoClose={3000} />
      </div>
    </AuthProvider>
  );
}

export default App;
