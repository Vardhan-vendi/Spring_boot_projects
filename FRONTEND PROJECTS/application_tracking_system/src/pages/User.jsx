import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  deleteUser,
  getAllUsers,
  getUserbyEmail,
  getUserById,
  getUsersByRole,
  getUsersByStatus,
} from "../services/UserApi";
import { Trash2, Pencil, Search } from "lucide-react";

const User = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("ALL");
  const [role, setRole] = useState("ALL");
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrormessage] = useState("");

  const getUsers = async () => {
    try {
      const res = await getAllUsers();
      setUsers(Array.isArray(res?.data) ? res.data : []);
      setIsError(false);
      setErrormessage("");
    } catch (err) {
      setIsError(true);
      setErrormessage(
        err.response?.data || "Failed to load users. Please try again."
      );
    }
  };

  const handleSearch = async (e) => {
    e?.preventDefault();
    const value = input.trim();

    setErrormessage("");
    setIsError(false);

    if (!value) {
      getUsers();
      return;
    }

    try {
      let res;
      if (/^\d+$/.test(value)) {
        res = await getUserById(parseInt(value, 10));
      } else {
        res = await getUserbyEmail(value);
      }

      const data = res?.data;
      setUsers(Array.isArray(data) ? data : data ? [data] : []);
    } catch (error) {
      setIsError(true);
      setErrormessage(
        error.response?.data || "Something went wrong. Please try again."
      );
      setUsers([]);
    }
  };

  const handleStatus = async (selectedStatus) => {
    setStatus(selectedStatus);
    setErrormessage("");
    setIsError(false);

    if (selectedStatus === "ALL") {
      getUsers();
      return;
    }

    try {
      const res = await getUsersByStatus(selectedStatus);
      setUsers(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      setIsError(true);
      setErrormessage(
        err.response?.data || "Something went wrong. Please try again."
      );
      setUsers([]);
    }
  };

  const handleRole = async (selectedRole) => {
    setRole(selectedRole);
    setErrormessage("");
    setIsError(false);

    if (selectedRole === "ALL") {
      getUsers();
      return;
    }

    try {
      const res = await getUsersByRole(selectedRole);
      setUsers(Array.isArray(res?.data) ? res.data : []);
    } catch (err) {
      setIsError(true);
      setErrormessage(
        err.response?.data || "Something went wrong. Please try again."
      );
      setUsers([]);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const handleEdit = (userId) => {
    navigate(`/dashboard/user/edit/${userId}`);
  };

  const handleDelete = async (userId) => {
    if (!window.confirm(`Are you sure you want to delete user ${userId}?`)) {
      return;
    }

    try {
      await deleteUser(userId);
      setUsers((prev) => prev.filter((u) => u.userId !== userId));
      setIsError(false);
      setErrormessage("");
    } catch (err) {
      setIsError(true);
      setErrormessage(
        err.response?.data || "Failed to delete user. Please try again."
      );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header & Filters */}
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-slate-800">All Users</h3>
          <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
            {users.length} {users.length === 1 ? "user" : "users"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <form onSubmit={handleSearch} className="flex items-center">
            <input
              type="text"
              name="input"
              value={input}
              onChange={(e) => {
                const val = e.target.value;
                setInput(val);
                if (val.trim() === "") {
                  getUsers();
                }
              }}
              placeholder="Search by User ID or Email..."
              className="w-60 px-3.5 py-2 text-sm border border-slate-300 rounded-l-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <button
              type="submit"
              className="px-3 py-2 bg-blue-600 text-white rounded-r-lg hover:bg-blue-700 transition-colors cursor-pointer"
              title="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          {/* Status Filter */}
          <select
            name="status"
            value={status}
            onChange={(e) => handleStatus(e.target.value)}
            className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
          >
            <option value="ALL">Status: All</option>
            <option value="ACTIVE">ACTIVE</option>
            <option value="INACTIVE">INACTIVE</option>
          </select>

          {/* Role Filter */}
          <select
            name="role"
            value={role}
            onChange={(e) => handleRole(e.target.value)}
            className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white text-slate-700 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
          >
            <option value="ALL">Role: All</option>
            <option value="ADMIN">ADMIN</option>
            <option value="RECRUITER">RECRUITER</option>
            <option value="CANDIDATE">CANDIDATE</option>
          </select>
        </div>
      </div>

      {/* Error Banner */}
      {isError && (
        <div className="mx-6 mt-4 px-4 py-2.5 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">
          {errorMessage}
        </div>
      )}

      {/* Table or Empty State */}
      {users.length === 0 ? (
        <div className="p-10 text-center text-slate-500 text-sm">
          No users found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-3.5">User ID</th>
                <th className="px-6 py-3.5">Full Name</th>
                <th className="px-6 py-3.5">Email</th>
                <th className="px-6 py-3.5">Phone Number</th>
                <th className="px-6 py-3.5">Status</th>
                <th className="px-6 py-3.5">Created At</th>
                <th className="px-6 py-3.5">Updated At</th>
                <th className="px-6 py-3.5 text-center">Edit</th>
                <th className="px-6 py-3.5 text-center">Delete</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {users.map((user, index) => (
                <tr
                  key={user.userId ?? index}
                  className="hover:bg-slate-50/80 transition-colors duration-150"
                >
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {user.userId}
                  </td>
                  <td className="px-6 py-4">{user.fullName}</td>
                  <td className="px-6 py-4 text-slate-600">{user.email}</td>
                  <td className="px-6 py-4 text-slate-600">
                    {user.phoneNumber}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                      {user.accountStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{user.createdAt}</td>
                  <td className="px-6 py-4 text-slate-500">{user.updatedAt}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      type="button"
                      onClick={() => handleEdit(user.userId)}
                      className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                      title="Edit user"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      type="button"
                      onClick={() => handleDelete(user.userId)}
                      className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      title="Delete user"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default User;