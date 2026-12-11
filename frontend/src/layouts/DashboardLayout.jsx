
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";
import DashboardHeader from "../components/dashboard/DashboardHeader";

export default function DashboardLayout({
  preview = false,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const basePath = preview
    ? "/dashboard-preview"
    : "/dashboard";

  return (
    <div className="min-h-screen flex
    bg-background text-foreground">

      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        basePath={basePath}
      />

      <div className="flex-1 min-w-0">

        <DashboardHeader
          setMobileOpen={setMobileOpen}
          preview={preview}
        />

        <main className="p-5 md:p-8">

          <Outlet />

        </main>

      </div>

    </div>
  );
}
