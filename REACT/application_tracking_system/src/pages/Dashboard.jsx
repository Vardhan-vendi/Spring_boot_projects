import { Link, Outlet, useLocation } from "react-router-dom";
import { UserPlus, Users, Briefcase, FileCheck } from "lucide-react";
import { useAuth } from "../context/AuthProvider";

const Dashboard = () => {
  const { currentUser } = useAuth();
  const location = useLocation();
  const isDashboardHome = location.pathname === "/dashboard";

  return (
    <div className="space-y-6">
      {isDashboardHome ? (
        <>
          {/* Welcome Header */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-slate-800">
              Welcome back{currentUser?.fullName ? `, ${currentUser.fullName}` : ""}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage users, job openings, and candidate applications from your Recruitment & ATS workspace.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              to="/user/register"
              className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600">
                  <UserPlus className="w-5 h-5" />
                </div>
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                Create User
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Register a new admin, recruiter, or candidate.
              </p>
            </Link>

            <Link
              to="/dashboard/user/all"
              className="group bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600">
                  <Users className="w-5 h-5" />
                </div>
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                All Users
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                View, search, and filter all registered users.
              </p>
            </Link>

            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm opacity-75">
              <div className="p-2.5 rounded-lg bg-purple-50 text-purple-600 w-fit">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-800">
                Job Openings
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Post and manage active job listings.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm opacity-75">
              <div className="p-2.5 rounded-lg bg-amber-50 text-amber-600 w-fit">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-800">
                Applications
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Track candidate progress across stages.
              </p>
            </div>
          </div>
        </>
      ) : (
        <Outlet />
      )}
    </div>
  );
};

export default Dashboard;