import { NavLink } from "react-router-dom";
import { Home, PawPrint, CalendarDays, Bell, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Beranda", path: "/home" },
  { icon: PawPrint, label: "Hewan", path: "/pets" },
  { icon: CalendarDays, label: "Reservasi", path: "/booking" },
  { icon: Bell, label: "Notifikasi", path: "/notifications" },
  { icon: User, label: "Profil", path: "/profile" },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-brand-surface border-t border-brand-primary/10 px-6 py-3 flex justify-between items-center z-50 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)] md:max-w-md md:mx-auto">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center gap-1 transition-all duration-300",
              isActive ? "text-brand-active" : "text-brand-text-muted hover:text-brand-primary"
            )
          }
        >
          {({ isActive }) => (
            <>
              <item.icon
                size={24}
                className={cn("transition-transform duration-300", isActive && "scale-110")}
                fill={isActive ? "currentColor" : "none"}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={cn("text-[10px] font-bold", isActive ? "opacity-100" : "opacity-70")}>
                {item.label}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
