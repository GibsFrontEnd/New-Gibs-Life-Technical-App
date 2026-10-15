import AdminSidebar from "../components/admin/admin.sidebar";
import { Outlet } from "react-router-dom";

const Admin = () => {
  return (
    <div className="w-full flex h-full">
      <div className="hidden"><AdminSidebar /></div>
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default Admin;