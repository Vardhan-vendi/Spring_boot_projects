import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, User, UserPlus, Users, ChevronDown } from 'lucide-react';

const SideNavbar = () => {
  const [userOpen, setUserOpen] = useState(true);

  return (
    <nav className="min-h-full px-4 py-6 bg-transparent select-none">
      {/* Page Heading */}
      <div className="px-3 mb-6">
        <h2 className="text-lg font-semibold tracking-tight text-slate-800">
          Dashboard
        </h2>
      </div>

      {/* Side Operations */}
      <ul className="space-y-1">
        <li>
          <NavLink
            to="/dashboard"
            end
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                isActive
                  ? 'font-semibold text-blue-600'
                  : 'font-medium text-slate-700 hover:text-slate-950 hover:translate-x-0.5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <LayoutDashboard
                  className={`w-4 h-4 shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-blue-600'
                      : 'text-slate-500 group-hover:text-slate-800'
                  }`}
                  strokeWidth={1.75}
                />
                <span>Dashboard</span>
              </>
            )}
          </NavLink>
        </li>

        <li>
          <button
            type="button"
            onClick={() => setUserOpen((prev) => !prev)}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-slate-950 transition-colors duration-200 cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <User className="w-4 h-4 text-slate-500" strokeWidth={1.75} />
              <span>User</span>
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                userOpen ? 'rotate-180' : ''
              }`}
              strokeWidth={1.75}
            />
          </button>

          {userOpen && (
            <ul className="mt-1 ml-5 pl-3 border-l border-slate-200 space-y-1">
              <li>
                <NavLink
                  to="/user/register"
                  className={({ isActive }) =>
                    `group flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      isActive
                        ? 'font-semibold text-blue-600'
                        : 'font-normal text-slate-600 hover:text-slate-900 hover:translate-x-0.5'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <UserPlus
                        className={`w-4 h-4 shrink-0 transition-colors duration-200 ${
                          isActive
                            ? 'text-blue-600'
                            : 'text-slate-400 group-hover:text-slate-700'
                        }`}
                        strokeWidth={1.75}
                      />
                      <span>Create</span>
                    </>
                  )}
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/dashboard/user/all"
                  className={({ isActive }) =>
                    `group flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      isActive
                        ? 'font-semibold text-blue-600'
                        : 'font-normal text-slate-600 hover:text-slate-900 hover:translate-x-0.5'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Users
                        className={`w-4 h-4 shrink-0 transition-colors duration-200 ${
                          isActive
                            ? 'text-blue-600'
                            : 'text-slate-400 group-hover:text-slate-700'
                        }`}
                        strokeWidth={1.75}
                      />
                      <span>Get Users</span>
                    </>
                  )}
                </NavLink>
              </li>
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default SideNavbar;