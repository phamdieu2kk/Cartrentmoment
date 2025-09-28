import React, { useEffect } from "react";
import NavbarOwner from "../../components/owner/NavbarOwner";
import Sidebar from "../../components/owner/Sidebar";
import { Outlet, useNavigate } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

const Layout = () => {
  const { isOwner } = useAppContext(); // ✅ lấy isOwner từ context
  const navigate = useNavigate(); // ✅ hook điều hướng

  useEffect(() => {
    if (!isOwner) {
      navigate("/"); // ✅ redirect về Home nếu không phải chủ xe
    }
  }, [isOwner, navigate]);

  return (
    <div className="flex flex-col">
      <NavbarOwner />
      <div className="flex">
        <Sidebar />
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
