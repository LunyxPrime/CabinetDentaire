import { useState } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Users, Stethoscope, Activity, Image as ImageIcon,
  CalendarDays, BookText, Settings, Bell, Search, ChevronLeft, Menu, LogOut, UserCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const nav = [
  { to: "/", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/patients", label: "Patients", icon: Users },
  { to: "/soins", label: "Soins", icon: Stethoscope },
  { to: "/odf", label: "ODF", icon: Activity },
  { to: "/imagerie", label: "Imagerie", icon: ImageIcon },
  { to: "/rendez-vous", label: "Rendez-vous", icon: CalendarDays },
  { to: "/registre", label: "Registre mensuel", icon: BookText },
];

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const { pathname } = useLocation();

  const current = nav.find(n => n.to !== "/" ? pathname.startsWith(n.to) : pathname === "/")?.label ?? "";

  return (
    <div className="min-h-screen flex w-full bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 bg-sidebar border-r border-sidebar-border flex flex-col transition-[width] duration-200",
          collapsed ? "w-[72px]" : "w-[264px]"
        )}
      >
        <div className="h-16 flex items-center gap-2 px-4 border-b border-sidebar-border">
          <div className="h-9 w-9 shrink-0 rounded-lg bg-gradient-primary grid place-items-center text-white font-bold shadow-glow">
            D
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-sidebar-foreground">DentaCare</span>
              <span className="text-[11px] text-muted-foreground">Gestion de cabinet</span>
            </div>
          )}
        </div>

        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {nav.map(item => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                )}
              >
                <item.icon className={cn("h-[18px] w-[18px] shrink-0", active && "text-primary")} />
                {!collapsed && <span className="truncate">{item.label}</span>}
                {!collapsed && active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-2 border-t border-sidebar-border">
          <NavLink
            to="/parametres"
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent/60"
          >
            <Settings className="h-[18px] w-[18px]" />
            {!collapsed && <span>Paramètres</span>}
          </NavLink>
        </div>
      </aside>

      {/* Main */}
      <div className={cn("flex-1 flex flex-col min-w-0 transition-[margin] duration-200", collapsed ? "ml-[72px]" : "ml-[264px]")}>
        {/* Header */}
        <header className="sticky top-0 z-20 h-16 bg-card/80 backdrop-blur border-b border-border flex items-center gap-3 px-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(c => !c)}
            className="text-muted-foreground"
            aria-label="Basculer la barre latérale"
          >
            {collapsed ? <Menu className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </Button>

          <div className="hidden md:flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">DentaCare</span>
            <span className="text-muted-foreground/50">/</span>
            <span className="font-medium text-foreground">{current}</span>
          </div>

          <div className="flex-1 max-w-md mx-auto md:mx-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher un patient, un acte, une facture…"
                className="pl-9 bg-muted/50 border-transparent focus-visible:bg-card"
              />
            </div>
          </div>

          <Button variant="ghost" size="icon" className="relative text-muted-foreground" aria-label="Notifications">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive ring-2 ring-card" />
          </Button>

          <div className="flex items-center gap-3 pl-3 border-l border-border">
            <div className="hidden sm:block text-right leading-tight">
              <div className="text-sm font-medium">Dr. Amine Bensalem</div>
              <div className="text-xs text-muted-foreground">Chirurgien-dentiste</div>
            </div>
            <div className="h-9 w-9 rounded-full bg-primary-soft text-primary grid place-items-center font-semibold">
              AB
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
