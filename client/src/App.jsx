import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import Home from './pages/Home';
import Tuition from './pages/Tuition';
import NotesHome from './pages/NotesHome';
import ClassPage from './pages/ClassPage';
import SubjectPage from './pages/SubjectPage';
import NotePage from './pages/NotePage';
import SearchPage from './pages/SearchPage';
import Admission from './pages/Admission';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const isAdmin = pathname.startsWith('/admin');

  return (
    <>
      {!isAdmin && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tuition" element={<Tuition />} />
          <Route path="/notes" element={<NotesHome />} />
          <Route path="/notes/:classSlug" element={<ClassPage />} />
          <Route path="/notes/:classSlug/:subjectSlug" element={<SubjectPage />} />
          <Route path="/note/:slug" element={<NotePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <WhatsAppFloat />}
    </>
  );
}
