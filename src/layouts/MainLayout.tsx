import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { SidebarContent } from "./Sidebar";
import { Footer } from "./Footer";
import { Drawer } from "../components/ui/Drawer";
import { useDisclosure } from "../hooks/useDisclosure";

export default function MainLayout() {
  const drawer = useDisclosure();

  useEffect(() => {
    const previous = document.title;
    document.title = "Admin · Taniku";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <div className="dark-surface flex min-h-screen flex-col bg-[#fafafa] text-ink transition-colors duration-200 dark:bg-[#111315] dark:text-white">
      <Navbar onMenuClick={drawer.open} />
      <div className="flex flex-1">
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-60 shrink-0 border-r border-slate-200/80 bg-white dark:border-white/10 dark:bg-[#14171a] lg:block">
          <SidebarContent />
        </aside>
        <Drawer isOpen={drawer.isOpen} onClose={drawer.close}>
          <SidebarContent onNavigate={drawer.close} />
        </Drawer>
        <main className="flex min-w-0 flex-1 flex-col">
          <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 lg:px-8">
            <Outlet />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
