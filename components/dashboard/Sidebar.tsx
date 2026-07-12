"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Plane,
  Wallet,
  Images,
  User,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  const links = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/trips",
      label: "Trips",
      icon: Plane,
    },
    {
      href: "/expenses",
      label: "Expenses",
      icon: Wallet,
    },
    {
      href: "/gallery",
      label: "Gallery",
      icon: Images,
    },
    {
      href: "/profile",
      label: "Profile",
      icon: User,
    },
    {
      href: "/settings",
      label: "Settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="w-72 border-r border-slate-200 bg-white/70 backdrop-blur-xl">
      <div className="p-8">
        <h1 className="text-3xl font-bold">Nodat</h1>
      </div>

      <nav className="space-y-2 px-4">
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-4 rounded-xl px-5 py-4 transition hover:bg-indigo-100"
            >
              <Icon size={20} />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}