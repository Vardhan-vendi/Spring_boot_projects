import { Outlet, useLocation } from 'react-router-dom';
import NavBar from '../components/NavBar.jsx';
import SideNavbar from '../components/SideNavbar.jsx';
import { useAuth } from '../context/AuthProvider.jsx';
import Home from '../pages/Home.jsx';

const MainLayout = () => {
  const { currentUser } = useAuth();
  const location = useLocation();
  const isDefault = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">
            Recruitment
            <span className="text-blue-600"> & ATS</span>
          </h2>

          <NavBar />
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1">
        {/* Sidebar only after login */}
        {currentUser && (
          <aside className="w-64 bg-white border-r border-slate-200 shrink-0">
            <SideNavbar />
          </aside>
        )}

        {/* Main content */}
        <main className="flex-1 p-6 overflow-x-auto">
          {isDefault && <Home />}
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-4 text-center text-sm">
        © 2026 Recruitment & Applicant Tracking System
      </footer>
    </div>
  );
};

export default MainLayout;