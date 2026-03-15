import { Outlet } from "react-router";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function Layout() {
  return (
    <div className="flex h-screen w-full bg-[#0a0a0a] overflow-hidden text-sm font-sans antialiased text-[#e4e4e7]">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 relative">
        <Topbar />
        <main className="flex-1 overflow-auto relative bg-[#0a0a0a]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}