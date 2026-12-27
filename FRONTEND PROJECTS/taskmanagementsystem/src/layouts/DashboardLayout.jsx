import { Navigate, Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { AuthContext } from "../context/AuthProvider";
import { useContext } from "react";
import SideNavBar from "../components/SideNavBar";

const DashboardLayout = () => {
  const { userCredientials } = useContext(AuthContext);

  return (
    <div className="h-screen grid grid-cols-[auto_1fr] grid-rows-[100px_1fr_60px] overflow-hidden">

      <SideNavBar className="col-start-1 row-start-1 row-span-2" />

      <Header className="col-start-2 row-start-1 flex items-center justify-between px-4" />

      <main className="col-start-2 row-start-2 p-3 min-h-0 min-w-0 overflow-y-auto">
        {userCredientials ? <Outlet /> : <Navigate to="/" replace />}
      </main>

      <Footer className="col-start-1 col-span-2 row-start-3" />

    </div>
  );
};

export default DashboardLayout;
